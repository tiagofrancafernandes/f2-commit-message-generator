import { PromptBuilder, IPromptBuilder } from './PromptBuilder';
import { GeneratorMode } from '../../core/types';

export class PromptBuilderFactory {
    static create(mode: GeneratorMode): IPromptBuilder {
        return new PromptBuilder(mode);
    }
}
