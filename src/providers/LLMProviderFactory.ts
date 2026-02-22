import { LLMProvider } from './LLMProvider';
import { LocalOllamaProvider } from './LocalOllamaProvider';
import { CloudOllamaProvider } from './CloudOllamaProvider';
import { CustomOllamaProvider } from './CustomOllamaProvider';
import { CustomCloudOllamaProvider } from './CustomCloudOllamaProvider';
import { OllamaType, LLMProviderConfig } from '../core/types';
import { ENDPOINTS } from '../core/constants';
import { Logger } from '../core/Logger';

export class LLMProviderFactory {
    private static readonly logger = Logger.getInstance();

    static create(config: LLMProviderConfig): LLMProvider {
        this.logger.debug(`Creating LLM provider with type: ${config.type}`);

        switch (config.type) {
            case 'local':
                return new LocalOllamaProvider(config.model);

            case 'cloud':
                if (!config.cloudApiKey) {
                    throw new Error('Cloud API key is required for Ollama Cloud');
                }
                return new CloudOllamaProvider(config.model, config.cloudApiKey);

            case 'custom':
                if (!config.customEndpoint) {
                    throw new Error('Custom endpoint is required');
                }
                return new CustomOllamaProvider(config.model, config.customEndpoint, config.customApiKey);

            case 'custom_cloud':
                if (!config.customEndpoint) {
                    throw new Error('Custom endpoint is required');
                }
                if (!config.customApiKey) {
                    throw new Error('API key is required for custom cloud provider');
                }
                return new CustomCloudOllamaProvider(config.model, config.customEndpoint, config.customApiKey);

            default:
                throw new Error(`Unknown Ollama type: ${config.type}`);
        }
    }

    static getEndpointForType(type: OllamaType, customEndpoint?: string): string {
        switch (type) {
            case 'local':
                return ENDPOINTS.LOCAL;
            case 'cloud':
                return ENDPOINTS.CLOUD;
            case 'custom':
            case 'custom_cloud':
                if (!customEndpoint) {
                    throw new Error('Custom endpoint is required');
                }
                return customEndpoint.endsWith('/') ? customEndpoint.slice(0, -1) : customEndpoint;
            default:
                throw new Error(`Unknown Ollama type: ${type}`);
        }
    }
}
