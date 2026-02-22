import * as https from 'https';
import * as http from 'http';

import * as vscode from 'vscode';

import { LLMProvider } from './LLMProvider';
import { GenerateOptions } from '../core/types';
import { Logger } from '../core/Logger';
import { DEFAULT_TIMEOUT, MAX_RETRIES, RETRY_DELAY } from '../core/constants';

export abstract class BaseOllamaProvider implements LLMProvider {
    protected readonly logger = Logger.getInstance();
    protected abstract endpoint: string;
    protected abstract model: string;

    abstract getEndpoint(): string;
    abstract isConfigured(): boolean;

    async generate(prompt: string, options: GenerateOptions): Promise<string> {
        const timeout = options.timeout ?? DEFAULT_TIMEOUT;
        const maxTokens = options.maxTokens;
        const temperature = options.temperature;

        this.logger.debug(`Generating with model: ${this.model}, timeout: ${timeout}ms`);

        for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
            try {
                if (options.cancellationToken?.isCancellationRequested) {
                    throw new Error('Generation was cancelled');
                }

                const response = await this.makeRequest(prompt, { maxTokens, temperature }, timeout);
                return this.parseResponse(response);
            } catch (error) {
                this.logger.error(`Generation attempt ${attempt} failed`, error);

                if (attempt === MAX_RETRIES) {
                    throw new Error(
                        `Failed to generate commit message after ${MAX_RETRIES} attempts: ${error instanceof Error ? error.message : 'Unknown error'}`
                    );
                }

                if (error instanceof Error && error.message.includes('cancelled')) {
                    throw error;
                }

                await this.delay(RETRY_DELAY * attempt);
            }
        }

        throw new Error('Failed to generate commit message');
    }

    protected makeRequest(
        prompt: string,
        options: { maxTokens?: number; temperature?: number },
        timeout: number
    ): Promise<string> {
        return new Promise((resolve, reject) => {
            const url = new URL(this.endpoint);
            const isHttps = url.protocol === 'https:';
            const httpModule = isHttps ? https : http;

            const requestBody = JSON.stringify({
                model: this.model,
                prompt,
                stream: false,
                options: {
                    num_predict: options.maxTokens,
                    temperature: options.temperature,
                },
            });

            const requestOptions = {
                hostname: url.hostname,
                port: url.port || (isHttps ? 443 : 80),
                path: url.pathname + '/api/generate',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(requestBody),
                    ...this.getHeaders(),
                },
                timeout,
            };

            this.logger.debug(`Request options: ${JSON.stringify({ ...requestOptions, headers: '***' })}`);

            const req = httpModule.request(requestOptions, (res) => {
                let data = '';

                res.on('data', (chunk) => {
                    data += chunk;
                });

                res.on('end', () => {
                    if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
                        resolve(data);
                    } else {
                        reject(new Error(`HTTP ${res.statusCode}: ${res.statusMessage}`));
                    }
                });
            });

            req.on('error', (error) => {
                reject(new Error(`Request failed: ${error.message}`));
            });

            req.on('timeout', () => {
                req.destroy();
                reject(new Error(`Request timed out after ${timeout}ms`));
            });

            req.write(requestBody);
            req.end();
        });
    }

    protected parseResponse(response: string): string {
        try {
            const parsed = JSON.parse(response);
            const responseText = parsed.response || parsed.choices?.[0]?.text || '';

            if (!responseText) {
                throw new Error('Empty response from LLM');
            }

            const cleaned = responseText.trim();
            this.logger.debug(`Parsed response length: ${cleaned.length}`);

            return cleaned;
        } catch (error) {
            this.logger.error('Failed to parse LLM response', error);
            throw new Error(`Invalid response from LLM: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    protected getHeaders(): Record<string, string> {
        return {};
    }

    protected delay(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}
