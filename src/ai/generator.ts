import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Config } from '../config/config.js';
import { buildCommitPrompt } from './prompt.js';
import { logger } from '../utils/logger.js';

export class CommitMessageGenerator {
    private config: Config;

    constructor(config: Config) {
        this.config = config;
    }

    async generateCommitMessage(diff: string): Promise<string> {
        const prompt = buildCommitPrompt(diff);

        // Try OpenAI first
        if (this.config.openaiApiKey) {
            return await this.generateWithOpenAI(prompt);
        }

        // Try Anthropic Claude
        if (this.config.anthropicApiKey) {
            return await this.generateWithAnthropic(prompt);
        }

        // Try Google Gemini
        if (this.config.googleApiKey) {
            return await this.generateWithGemini(prompt);
        }

        throw new Error('No API key configured');
    }

    private async generateWithOpenAI(prompt: string): Promise<string> {
        try {
            logger.info('Generating commit message with OpenAI...');

            const openai = new OpenAI({
                apiKey: this.config.openaiApiKey,
            });

            const response = await openai.chat.completions.create({
                model: 'gpt-4o-mini',
                messages: [
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
                temperature: 0.3,
                max_tokens: 100,
            });

            const message = response.choices[0]?.message?.content?.trim();

            if (!message) {
                throw new Error('Empty response from OpenAI');
            }

            return message;
        } catch (error) {
            logger.error('OpenAI API error');
            throw error;
        }
    }

    private async generateWithAnthropic(prompt: string): Promise<string> {
        try {
            logger.info('Generating commit message with Anthropic Claude...');

            const anthropic = new Anthropic({
                apiKey: this.config.anthropicApiKey,
            });

            const response = await anthropic.messages.create({
                model: 'claude-3-5-haiku-20241022',
                max_tokens: 100,
                temperature: 0.3,
                messages: [
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
            });

            const message = response.content[0];

            if (message.type !== 'text') {
                throw new Error('Unexpected response type from Anthropic');
            }

            return message.text.trim();
        } catch (error) {
            logger.error('Anthropic API error');
            throw error;
        }
    }

    private async generateWithGemini(prompt: string): Promise<string> {
        try {
            logger.info('Generating commit message with Google Gemini...');

            const genAI = new GoogleGenerativeAI(this.config.googleApiKey!);
            const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.3,
                    maxOutputTokens: 100,
                },
            });

            const message = result.response.text().trim();

            if (!message) {
                throw new Error('Empty response from Gemini');
            }

            return message;
        } catch (error) {
            logger.error('Google Gemini API error');
            throw error;
        }
    }
}
