export function buildCommitPrompt(diff: string): string {
    return `You are an expert Git commit message generator. Analyze the following git diff and generate a concise, professional conventional commit message.

RULES:
1. Follow the Conventional Commits format: <type>(<scope>): <description>
2. Types: feat, fix, refactor, docs, test, chore, perf, style, ci, build
3. Keep the description under 72 characters
4. Use imperative mood ("add" not "added" or "adds")
5. Do not include any explanation, just the commit message
6. If multiple changes, focus on the most significant one
7. Scope is optional but recommended for clarity

EXAMPLES:
- feat(auth): add Google OAuth integration
- fix(api): resolve null pointer in user endpoint
- refactor(utils): extract validation logic to helper
- docs(readme): update installation instructions

GIT DIFF:
${diff}

Generate ONLY the commit message, nothing else:`;
}
