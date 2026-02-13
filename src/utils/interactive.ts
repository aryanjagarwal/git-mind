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
