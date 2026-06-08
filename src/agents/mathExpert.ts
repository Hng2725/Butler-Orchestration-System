import { anthropic } from '../services/llm.js';
import { config } from '../config/env.js';

export async function mathExpert(task: string): Promise<string> {
    console.log(`\n [Math Expert] Đang tính toán: ${task}`);
    const res = await anthropic.messages.create({
        model: config.MODEL,
        max_tokens: 300,
        system: "Bạn là một máy tính toán học vĩ đại. Trả lời trực tiếp kết quả, không giải thích dài dòng.",
        messages: [{ role: 'user', content: task }]
    });
    const firstContent = res.content?.[0];
    return firstContent?.type === 'text' ? firstContent.text : '';
}