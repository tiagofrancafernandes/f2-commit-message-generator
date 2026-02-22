/** @type {import('eslint').Linter.Config} */
module.exports = {
    root: true,

    parser: '@typescript-eslint/parser',

    parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        project: './tsconfig.json',
    },

    env: {
        node: true,
        es2020: true,
    },

    plugins: ['@typescript-eslint', 'import'],

    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:import/recommended',
        'plugin:import/typescript',
        'prettier',
    ],

    settings: {
        // 👇 ESSENCIAL PARA EXTENSÃO VSCODE
        'import/core-modules': ['vscode'],

        'import/resolver': {
            typescript: {
                project: './tsconfig.json',
            },
        },
    },

    rules: {
        '@typescript-eslint/no-unused-vars': [
            'warn',
            {
                argsIgnorePattern: '^_',
                varsIgnorePattern: '^_',
            },
        ],

        '@typescript-eslint/no-explicit-any': 'warn',
        '@typescript-eslint/no-floating-promises': 'warn',

        'prefer-const': 'error',
        'no-var': 'error',
        'no-console': 'off',

        'import/order': [
            'warn',
            {
                groups: ['builtin', 'external', 'internal', ['parent', 'sibling', 'index']],
                'newlines-between': 'always',
            },
        ],
    },

    ignorePatterns: ['out', 'dist', 'node_modules'],
};
