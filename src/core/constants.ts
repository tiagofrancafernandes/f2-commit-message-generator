export const CONFIG_KEYS = {
    OLLAMA_TYPE: 'f2-commit-message.ollama.type',
    OLLAMA_MODEL: 'f2-commit-message.ollama.model',
    OLLAMA_LANGUAGE: 'f2-commit-message.ollama.language',
    CUSTOM_ENDPOINT: 'f2-commit-message.ollama.custom.endpoint',
    CUSTOM_API_KEY: 'f2-commit-message.ollama.custom.apiKey',
    CUSTOM_MAX_TOKENS: 'f2-commit-message.ollama.custom.maxTokens',
    CUSTOM_TEMPERATURE: 'f2-commit-message.ollama.custom.temperature',
    CLOUD_API_KEY: 'f2-commit-message.ollama.cloud.apiKey',
    CLOUD_MAX_TOKENS: 'f2-commit-message.ollama.cloud.maxTokens',
    CLOUD_TEMPERATURE: 'f2-commit-message.ollama.cloud.temperature',
    ADDITIONAL_INSTRUCTIONS: 'f2-commit-message.ollama.aditional_instructions',
    GENERATOR: 'f2-commit-message.ollama.generator',
    MESSAGE_APPROVE_METHOD: 'f2-commit-message.general.messageApproveMethod',
    ENABLE_DEBUG: 'f2-commit-message.general.enableDebug',
    REQUEST_TIMEOUT: 'f2-commit-message.general.requestTimeout',
    ENABLE_CONVENTIONAL_COMMITS: 'f2-commit-message.general.enableConventionalCommits',
    MAX_VARIATIONS: 'f2-commit-message.general.maxVariations',
} as const;

export const ENDPOINTS = {
    LOCAL: 'http://localhost:11434',
    CLOUD: 'https://api.ollama.com',
} as const;

export const OUTPUT_CHANNEL_NAME = 'F2 Commit Message';
export const EXTENSION_ID = 'f2-commit-message';

export const CONVENTIONAL_COMMIT_PATTERNS = {
    FEAT: /feat|feature|new|add/i,
    FIX: /fix|bug|repair|correct/i,
    REFACTOR: /refactor|restructure|reorganize/i,
    DOCS: /docs|documentation|readme/i,
    STYLE: /style|formatting|whitespace/i,
    TEST: /test|testing|spec/i,
    CHORE: /chore|maintenance|cleanup/i,
    PERF: /perf|performance|optimize/i,
    CI: /ci|continuous.?integration|build|pipeline/i,
    BUILD: /build|compile|bundle/i,
    REVERT: /revert|rollback/i,
} as const;

export const DEFAULT_TIMEOUT = 30000;
export const MAX_RETRIES = 2;
export const RETRY_DELAY = 1000;
