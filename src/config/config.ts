import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export interface Config {
    openaiApiKey?: string;
    anthropicApiKey?: string;
    googleApiKey?: string;
}

export function loadConfig(): Config {
    return {
        openaiApiKey: process.env.OPENAI_API_KEY,
        anthropicApiKey: process.env.ANTHROPIC_API_KEY,
        googleApiKey: process.env.GOOGLE_API_KEY,
    };
}

export function validateConfig(config: Config): { isValid: boolean; provider?: string; error?: string } {
    if (config.openaiApiKey) {
        return { isValid: true, provider: 'OpenAI' };
    }

    if (config.anthropicApiKey) {
        return { isValid: true, provider: 'Anthropic Claude' };
    }

    if (config.googleApiKey) {
        return { isValid: true, provider: 'Google Gemini' };
    }

    return {
        isValid: false,
        error: 'No API key found. Please configure one of: OPENAI_API_KEY, ANTHROPIC_API_KEY, or GOOGLE_API_KEY in your .env file',
    };
}
