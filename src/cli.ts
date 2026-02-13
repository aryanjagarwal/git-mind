#!/usr/bin/env node

import { Command } from 'commander';
import { loadConfig, validateConfig, setApiKey, getAvailableProviders } from './config/config.js';
import { GitDiffReader } from './git/diff.js';
import { GitCommitExecutor } from './git/commit.js';
import { CommitMessageGenerator } from './ai/generator.js';
import { promptUserAction, UserAction, promptProviderSelection, promptApiKey, promptModelSelection } from './utils/interactive.js';
import { logger } from './utils/logger.js';

const program = new Command();

program
    .name('gitmind')
    .description('AI-powered Git commit message generator')
    .version('0.1.0')
    .option('-a, --auto', 'Automatically commit without confirmation')
    .action(async (options) => {
        try {
            // Load and validate configuration
            let config = loadConfig();
            let validation = validateConfig(config);

            // Prompt user to select AI provider
            const selectedProvider = await promptProviderSelection(validation.availableProviders);
            const provider = validation.availableProviders.find(p => p.id === selectedProvider);

            if (!provider) {
                logger.error('Invalid provider selected');
                process.exit(1);
            }

            // Check if API key exists for selected provider
            if (!provider.hasKey) {
                logger.info(`No API key found for ${provider.name}`);
                const apiKey = await promptApiKey(provider.name);
                setApiKey(provider.id, apiKey);

                // Reload config with new API key
                config = loadConfig();
                validation = validateConfig(config);
            }

            // Prompt for model selection
            const selectedModel = await promptModelSelection(provider.name, provider.models, provider.defaultModel);

            logger.success(`Using ${provider.name} (${selectedModel}) for commit message generation`);

            // Initialize Git operations
            const diffReader = new GitDiffReader();
            const commitExecutor = new GitCommitExecutor();

            // Check if we're in a git repository
            const isRepo = await diffReader.isGitRepository();
            if (!isRepo) {
                logger.error('Not a git repository');
                logger.info('Run "git init" to initialize a repository');
                process.exit(1);
            }

            // Check for staged changes
            const hasChanges = await diffReader.hasStagedChanges();
            if (!hasChanges) {
                logger.warning('No staged changes found');
                logger.info('Stage your changes with "git add <files>"');
                process.exit(1);
            }

            // Get staged files for display
            const stagedFiles = await diffReader.getStagedFiles();
            logger.info(`Staged files: ${stagedFiles.join(', ')}`);

            // Get the diff
            const diff = await diffReader.getStagedDiff();

            // Generate commit message with selected provider and model
            const generator = new CommitMessageGenerator(config);
            const commitMessage = await generator.generateCommitMessage(diff, selectedProvider, selectedModel);

            // Auto mode - commit immediately
            if (options.auto) {
                logger.highlight(`\n${commitMessage}\n`);
                console.log('Committing automatically: ', commitMessage);
                await commitExecutor.executeCommit(commitMessage);
                process.exit(0);
            }

            // Interactive mode - ask user
            const { action, message } = await promptUserAction(commitMessage);

            if (action === UserAction.CANCEL) {
                logger.info('Commit cancelled');
                process.exit(0);
            }

            if (action === UserAction.COMMIT) {
                await commitExecutor.executeCommit(message);
                process.exit(0);
            }

        } catch (error) {
            if (error instanceof Error) {
                logger.error(error.message);
            } else {
                logger.error('An unexpected error occurred');
            }
            process.exit(1);
        }
    });

program.parse();
