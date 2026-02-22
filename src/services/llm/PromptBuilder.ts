import { PromptContext, GeneratorMode } from '../../core/types';
import { Logger } from '../../core/Logger';

export interface IPromptBuilder {
    build(context: PromptContext): string;
}

export class PromptBuilder implements IPromptBuilder {
    protected readonly logger = Logger.getInstance();
    protected readonly mode: GeneratorMode;

    constructor(mode: GeneratorMode) {
        this.mode = mode;
    }

    build(context: PromptContext): string {
        this.logger.debug(`Building prompt with mode: ${this.mode}`);

        const basePrompt = this.buildBasePrompt(context);
        const modeSpecificPrompt = this.buildModeSpecificPrompt();
        const instructions = this.buildInstructions(context);

        return `${basePrompt}\n\n${modeSpecificPrompt}\n\n${instructions}`;
    }

    protected buildBasePrompt(context: PromptContext): string {
        return `You are a helpful assistant that writes clear, concise Git commit messages in ${context.language}.

Git diff to analyze:
\`\`\`diff
${context.gitDiff}
\`\`\``;
    }

    protected buildModeSpecificPrompt(): string {
        switch (this.mode) {
            case 'basic_1_line':
                return 'Write a single-line commit message that summarizes the changes. Keep it under 50 characters if possible.';

            case 'advanced_1_line':
                return 'Write a single-line commit message that follows conventional commit format (type: description). Keep it under 72 characters.';

            case 'basic_multiline':
                return `Write a commit message with the following structure:
- First line: concise summary (under 50 characters)
- Second line: blank
- Following lines: more detailed explanation of the changes`;

            case 'extended_multiline':
                return `Write a detailed commit message with the following structure:
- First line: concise summary using conventional commit format (type: description)
- Second line: blank
- Body: detailed explanation of the changes
- Footer: any breaking changes or references (optional)`;

            case 'detailed_multiline':
                return `Write a comprehensive commit message with the following structure:
- First line: concise summary using conventional commit format (type: scope: description)
- Second line: blank
- Body: multiple paragraphs explaining:
  * What was changed and why
  * How it addresses the issue
  * Any side effects or considerations
- Footer: breaking changes, issue references, or co-authored-by lines`;

            default:
                return 'Write a clear commit message describing the changes.';
        }
    }

    protected buildInstructions(context: PromptContext): string {
        const instructions = [
            'Guidelines:',
            '- Use present tense, imperative mood (e.g., "Add feature" not "Added feature")',
            '- Capitalize the first letter of the first line',
            '- Do not end the first line with a period',
            '- Be specific about what changed, not why it changed',
            '- Focus on the "what" and "how", not the "why"',
        ];

        if (context.conventionalCommit) {
            instructions.push(`- Use conventional commit type: ${context.conventionalCommit}`);
        }

        if (context.additionalInstructions) {
            instructions.push(`- Additional: ${context.additionalInstructions}`);
        }

        return instructions.join('\n');
    }
}
