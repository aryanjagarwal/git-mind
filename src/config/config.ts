import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export type AIProvider = 'openai' | 'anthropic' | 'google';

export interface Config {
    openaiApiKey?: string;
    anthropicApiKey?: string;
    googleApiKey?: string;
}

export interface AvailableProvider {
    id: AIProvider;
    name: string;
    hasKey: boolean;
    models: string[];
    defaultModel: string;
}

export function loadConfig(): Config {
    return {
        openaiApiKey: process.env.OPENAI_API_KEY,
        anthropicApiKey: process.env.ANTHROPIC_API_KEY,
        googleApiKey: process.env.GOOGLE_API_KEY,
    };
}

export function getAvailableProviders(config: Config): AvailableProvider[] {
    return [
        {
            id: 'openai',
            name: 'OpenAI',
            hasKey: !!config.openaiApiKey,
            models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'gpt-3.5-turbo'],
            defaultModel: 'gpt-4o-mini'
        },
        {
            id: 'anthropic',
            name: 'Anthropic Claude',
            hasKey: !!config.anthropicApiKey,
            models: ['claude-3-5-sonnet-20241022', 'claude-3-5-haiku-20241022', 'claude-3-opus-20240229'],
            defaultModel: 'claude-3-5-haiku-20241022'
        },
        {
            id: 'google',
            name: 'Google Gemini',
            hasKey: !!config.googleApiKey,
            models: ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-flash-latest', 'gemini-pro-latest'],
            defaultModel: 'gemini-2.5-flash'
        },
    ];
}

export function validateConfig(config: Config): { isValid: boolean; availableProviders: AvailableProvider[]; error?: string } {
    const providers = getAvailableProviders(config);
    const hasAnyKey = providers.some(p => p.hasKey);

    if (!hasAnyKey) {
        return {
            isValid: false,
            availableProviders: providers,
            error: 'No API key found. You will be prompted to enter one.',
        };
    }

    return {
        isValid: true,
        availableProviders: providers,
    };
}

export function setApiKey(provider: AIProvider, apiKey: string): void {
    switch (provider) {
        case 'openai':
            process.env.OPENAI_API_KEY = apiKey;
            break;
        case 'anthropic':
            process.env.ANTHROPIC_API_KEY = apiKey;
            break;
        case 'google':
            process.env.GOOGLE_API_KEY = apiKey;
            break;
    }
}
