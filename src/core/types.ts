export type OllamaType = 'local' | 'cloud' | 'custom' | 'custom_cloud';

export type MessageApproveMethod = 'quick_pick' | 'message_file';

export type GeneratorMode =
    | 'basic_1_line'
    | 'advanced_1_line'
    | 'basic_multiline'
    | 'extended_multiline'
    | 'detailed_multiline';

export type ConventionalCommitType =
    | 'feat'
    | 'fix'
    | 'refactor'
    | 'docs'
    | 'style'
    | 'test'
    | 'chore'
    | 'perf'
    | 'ci'
    | 'build'
    | 'revert';
import type { CancellationToken } from 'vscode';

export interface GenerateOptions {
    maxTokens?: number;
    temperature?: number;
    timeout?: number;
    cancellationToken?: CancellationToken;
}

export interface CommitMessageGenerationResult {
    message: string;
    prefix?: ConventionalCommitType;
    variations: string[];
}

export interface GitDiff {
    files: ChangedFile[];
    summary: string;
}

export interface ChangedFile {
    path: string;
    status: 'added' | 'modified' | 'deleted' | 'renamed';
    diff: string;
}

export interface LLMProviderConfig {
    type: OllamaType;
    model: string;
    language: string;
    customEndpoint?: string;
    customApiKey?: string;
    cloudApiKey?: string;
    customMaxTokens?: number;
    cloudMaxTokens?: number;
    customTemperature?: number;
    cloudTemperature?: number;
    additionalInstructions?: string;
}

export interface ExtensionConfig extends LLMProviderConfig {
    generatorMode: GeneratorMode;
    messageApproveMethod: MessageApproveMethod;
    enableDebug: boolean;
    requestTimeout: number;
    enableConventionalCommits: boolean;
    maxVariations: number;
}

export interface PromptContext {
    gitDiff: string;
    language: string;
    additionalInstructions?: string;
    conventionalCommit?: ConventionalCommitType;
}
