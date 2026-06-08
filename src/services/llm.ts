import Anthropic from '@anthropic-ai/sdk';
import { config } from '../config/env.js';

// Khởi tạo một lần (Singleton pattern) và tái sử dụng ở mọi nơi
export const anthropic = new Anthropic({
    apiKey: config.ANTHROPIC_API_KEY,
}); 