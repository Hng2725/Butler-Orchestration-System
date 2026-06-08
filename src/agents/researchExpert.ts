import { anthropic } from '../services/llm.js';
import { config } from '../config/env.js';

export async function researchExpert(topic: string): Promise<string> {
    console.log(`\n [Research Expert] Đang tổng hợp dữ liệu: ${topic}`);
    const res = await anthropic.messages.create({
        model: config.MODEL,
        max_tokens: 500,
        system: "Bạn là nhà nghiên cứu lịch sử. Hãy cung cấp thông tin cô đọng, chính xác.",
        messages: [{ role: 'user', content: topic }]
    });

    const first = res?.content && res.content.length ? res.content[0] : undefined;
    if (!first) return '';
    return first.type === 'text' && typeof first.text === 'string' ? first.text : '';
}