import inquirer from 'inquirer';

export enum UserAction {
    COMMIT = 'commit',
    EDIT = 'edit',
    CANCEL = 'cancel',
}

export async function promptUserAction(commitMessage: string): Promise<{ action: UserAction; message: string }> {
    console.log('\n📝 Generated commit message:');
    console.log('─'.repeat(50));
    console.log(commitMessage);
    console.log('─'.repeat(50));
    console.log();

    const { action } = await inquirer.prompt([
        {
            type: 'list',
            name: 'action',
            message: 'What would you like to do?',
            choices: [
                { name: '✓ Commit with this message', value: UserAction.COMMIT },
                { name: '✎ Edit message', value: UserAction.EDIT },
                { name: '✗ Cancel', value: UserAction.CANCEL },
            ],
        },
    ]);

    if (action === UserAction.EDIT) {
        const { editedMessage } = await inquirer.prompt([
            {
                type: 'input',
                name: 'editedMessage',
                message: 'Enter your commit message:',
                default: commitMessage,
                validate: (input: string) => {
                    if (!input.trim()) {
                        return 'Commit message cannot be empty';
                    }
                    return true;
                },
            },
        ]);

        return { action: UserAction.COMMIT, message: editedMessage };
    }

    return { action, message: commitMessage };
}

export async function promptProviderSelection(availableProviders: Array<{ id: string; name: string; hasKey: boolean }>): Promise<string> {
    const choices = availableProviders.map(p => ({
        name: `${p.name}${p.hasKey ? ' ✓' : ' (no API key)'}`,
        value: p.id,
    }));

    const { provider } = await inquirer.prompt([
        {
            type: 'list',
            name: 'provider',
            message: 'Select AI provider:',
            choices,
        },
    ]);

    return provider;
}

export async function promptApiKey(providerName: string): Promise<string> {
    const { apiKey } = await inquirer.prompt([
        {
            type: 'password',
            name: 'apiKey',
            message: `Enter your ${providerName} API key:`,
            validate: (input: string) => {
                if (!input.trim()) {
                    return 'API key cannot be empty';
                }
                return true;
            },
        },
    ]);

    return apiKey;
}

export async function promptModelSelection(providerName: string, models: string[], defaultModel: string): Promise<string> {
    const choices = models.map(model => ({
        name: model === defaultModel ? `${model} (recommended)` : model,
        value: model,
    }));

    const { model } = await inquirer.prompt([
        {
            type: 'list',
            name: 'model',
            message: `Select ${providerName} model:`,
            choices,
            default: defaultModel,
        },
    ]);

    return model;
}
