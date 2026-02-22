import { BaseOllamaProvider } from './BaseOllamaProvider';
import { Logger } from '../core/Logger';

export class CustomCloudOllamaProvider extends BaseOllamaProvider {
    protected endpoint: string;
    private apiKey: string;

    constructor(
        readonly model: string,
        endpoint: string,
        apiKey: string
    ) {
        super();

        if (!endpoint) {
            throw new Error('Custom endpoint is required');
        }

        if (!apiKey) {
            throw new Error('API key is required for custom cloud provider');
        }

        this.endpoint = endpoint.endsWith('/') ? endpoint.slice(0, -1) : endpoint;
        this.apiKey = apiKey;
    }

    getEndpoint(): string {
        return this.endpoint;
    }

    isConfigured(): boolean {
        return this.model.length > 0 && this.endpoint.length > 0 && this.apiKey.length > 0;
    }

    protected getHeaders(): Record<string, string> {
        return {
            Authorization: `Bearer ${this.apiKey}`,
        };
    }
}
