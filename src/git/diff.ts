import simpleGit, { SimpleGit } from 'simple-git';
import { logger } from '../utils/logger.js';

export class GitDiffReader {
    private git: SimpleGit;

    constructor() {
        this.git = simpleGit();
    }

    async isGitRepository(): Promise<boolean> {
        try {
            await this.git.status();
            return true;
        } catch (error) {
            return false;
        }
    }

    async hasStagedChanges(): Promise<boolean> {
        try {
            const status = await this.git.status();
            return status.staged.length > 0;
        } catch (error) {
            logger.error('Failed to check git status');
            throw error;
        }
    }

    async getStagedDiff(): Promise<string> {
        try {
            // Get the diff of staged changes
            const diff = await this.git.diff(['--cached']);

            if (!diff) {
                throw new Error('No staged changes found');
            }

            return diff;
        } catch (error) {
            logger.error('Failed to read git diff');
            throw error;
        }
    }

    async getStagedFiles(): Promise<string[]> {
        try {
            const status = await this.git.status();
            return status.staged;
        } catch (error) {
            logger.error('Failed to get staged files');
            throw error;
        }
    }
}
