import { BaseOllamaProvider } from './BaseOllamaProvider';
import { Logger } from '../core/Logger';

export class CustomOllamaProvider extends BaseOllamaProvider {
    protected endpoint: string;
    private apiKey?: string;
    protected readonly logger = Logger.getInstance();

    constructor(
        readonly model: string,
        endpoint: string,
        apiKey?: string
    ) {
        super();

        if (!endpoint) {
            throw new Error('Custom endpoint is required');
        }

        this.endpoint = endpoint.endsWith('/') ? endpoint.slice(0, -1) : endpoint;
        this.apiKey = apiKey;
    }

    getEndpoint(): string {
        return this.endpoint;
    }

    isConfigured(): boolean {
        return this.model.length > 0 && this.endpoint.length > 0;
    }

    protected getHeaders(): Record<string, string> {
        const headers: Record<string, string> = {};

        if (this.apiKey) {
            headers['Authorization'] = `Bearer ${this.apiKey}`;
        }

        return headers;
    }
}
