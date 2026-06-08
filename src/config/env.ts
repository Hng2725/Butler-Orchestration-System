import dotenv from 'dotenv';
import process from 'process';

// Load environment variables từ file .env
dotenv.config();

export const config = {
    ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY || '',
    MODEL: 'claude-haiku-4-5-20251001'
};

if (!config.ANTHROPIC_API_KEY) {
    throw new Error("Thiếu ANTHROPIC_API_KEY trong file .env");
}