import simpleGit, { SimpleGit } from 'simple-git';
import { logger } from '../utils/logger.js';

export class GitCommitExecutor {
    private git: SimpleGit;

    constructor() {
        this.git = simpleGit();
    }

    async executeCommit(message: string): Promise<void> {
        try {
            if (!message || !message.trim()) {
                throw new Error('Commit message cannot be empty');
            }

            await this.git.commit(message);
            logger.success('Commit created successfully!');
        } catch (error) {
            logger.error('Failed to create commit');
            throw error;
        }
    }
}
