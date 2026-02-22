import { BaseOllamaProvider } from './BaseOllamaProvider';
import { ENDPOINTS } from '../core/constants';

export class LocalOllamaProvider extends BaseOllamaProvider {
    protected endpoint = ENDPOINTS.LOCAL;

    constructor(readonly model: string) {
        super();
    }

    getEndpoint(): string {
        return this.endpoint;
    }

    isConfigured(): boolean {
        return this.model.length > 0;
    }
}
