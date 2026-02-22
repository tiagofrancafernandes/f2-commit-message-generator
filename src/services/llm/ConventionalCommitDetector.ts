import { ConventionalCommitType } from '../../core/types';
import { CONVENTIONAL_COMMIT_PATTERNS } from '../../core/constants';
import { Logger } from '../../core/Logger';

export class ConventionalCommitDetector {
    private static readonly logger = Logger.getInstance();
    private static readonly TYPE_PRIORITY: ConventionalCommitType[] = [
        'fix',
        'feat',
        'perf',
        'test',
        'docs',
        'refactor',
        'style',
        'ci',
        'build',
        'chore',
        'revert',
    ];

    static detect(gitDiff: string): ConventionalCommitType | undefined {
        if (!gitDiff) {
            return undefined;
        }

        this.logger.debug('Detecting conventional commit type from diff');

        const scores = new Map<ConventionalCommitType, number>();

        for (const [type, pattern] of Object.entries(CONVENTIONAL_COMMIT_PATTERNS)) {
            const matches = gitDiff.match(pattern);
            if (matches) {
                scores.set(type as ConventionalCommitType, matches.length);
            }
        }

        if (scores.size === 0) {
            return undefined;
        }

        this.logger.debug(
            `Detected commit types: ${Array.from(scores.entries())
                .map(([t, s]) => `${t}:${s}`)
                .join(', ')}`
        );

        let bestType: ConventionalCommitType | undefined;
        let bestScore = 0;

        for (const type of this.TYPE_PRIORITY) {
            const score = scores.get(type) ?? 0;
            if (score > bestScore) {
                bestScore = score;
                bestType = type;
            }
        }

        this.logger.debug(`Selected commit type: ${bestType}`);
        return bestType;
    }

    static isValidType(type: string): type is ConventionalCommitType {
        return Object.keys(CONVENTIONAL_COMMIT_PATTERNS).includes(type);
    }
}
