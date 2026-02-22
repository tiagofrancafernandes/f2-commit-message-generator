import * as vscode from 'vscode';

import { OUTPUT_CHANNEL_NAME } from './constants';

export class Logger {
    private static instance: Logger;
    private outputChannel: vscode.OutputChannel;

    private constructor() {
        this.outputChannel = vscode.window.createOutputChannel(OUTPUT_CHANNEL_NAME);
    }

    static getInstance(): Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }

    info(message: string): void {
        const timestamp = new Date().toISOString();
        this.outputChannel.appendLine(`[INFO ${timestamp}] ${message}`);
    }

    error(message: string, error?: unknown): void {
        const timestamp = new Date().toISOString();
        this.outputChannel.appendLine(`[ERROR ${timestamp}] ${message}`);
        if (error) {
            if (error instanceof Error) {
                this.outputChannel.appendLine(`  ${error.message}`);
                if (error.stack) {
                    this.outputChannel.appendLine(`  Stack: ${error.stack}`);
                }
            } else {
                this.outputChannel.appendLine(`  ${String(error)}`);
            }
        }
    }

    debug(message: string): void {
        const config = vscode.workspace.getConfiguration('f2-commit-message');
        const enableDebug = config.get<boolean>('general.enableDebug', false);

        if (enableDebug) {
            const timestamp = new Date().toISOString();
            this.outputChannel.appendLine(`[DEBUG ${timestamp}] ${message}`);
        }
    }

    warn(message: string): void {
        const timestamp = new Date().toISOString();
        this.outputChannel.appendLine(`[WARN ${timestamp}] ${message}`);
    }

    show(): void {
        this.outputChannel.show();
    }

    dispose(): void {
        this.outputChannel.dispose();
    }
}
