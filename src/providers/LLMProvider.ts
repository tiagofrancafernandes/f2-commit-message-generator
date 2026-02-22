import { GenerateOptions } from '../core/types';

export interface LLMProvider {
    generate(prompt: string, options: GenerateOptions): Promise<string>;
    getEndpoint(): string;
    isConfigured(): boolean;
}
