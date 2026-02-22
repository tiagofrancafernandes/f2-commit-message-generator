import { BaseOllamaProvider } from './BaseOllamaProvider';
import { ENDPOINTS } from '../core/constants';

export class CloudOllamaProvider extends BaseOllamaProvider {
    protected endpoint = ENDPOINTS.CLOUD;
    private apiKey: string;

    constructor(
        readonly model: string,
        apiKey: string
    ) {
        super();
        this.apiKey = apiKey;
    }

    getEndpoint(): string {
        return this.endpoint;
    }

    isConfigured(): boolean {
        return this.model.length > 0 && this.apiKey.length > 0;
    }

    protected getHeaders(): Record<string, string> {
        return {
            Authorization: `Bearer ${this.apiKey}`,
        };
    }
}
