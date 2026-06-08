import Anthropic from '@anthropic-ai/sdk';
import { anthropic } from '../services/llm.js';
import { config } from '../config/env.js';
import { butlerTools } from '../tools/definitions.js';
import { mathExpert } from './mathExpert.js';
import { researchExpert } from './researchExpert.js';

export async function runButler(userPrompt: string) {
    console.log(`\n================================`);
    console.log(`User: "${userPrompt}"`);
    console.log(`[Butler] Đang phân tích yêu cầu để điều phối...`);

    const butlerDecision = await anthropic.messages.create({
        model: config.MODEL,
        max_tokens: 500,
        system: "Bạn là Alfred - Người quản gia điều phối. Phân tích yêu cầu và gọi ĐÚNG chuyên gia. Nếu là câu chào hỏi đơn giản, hãy tự trả lời lịch sự.",
        messages: [{ role: 'user', content: userPrompt }],
        tools: butlerTools
    });

    if (butlerDecision.stop_reason === 'tool_use') {
        const toolUse = butlerDecision.content.find(c => c.type === 'tool_use') as Anthropic.ToolUseBlock;
        let expertResult = '';

        // Định tuyến công việc
        if (toolUse.name === 'route_to_math_expert') {
            expertResult = await mathExpert((toolUse.input as any).task);
        } else if (toolUse.name === 'route_to_research_expert') {
            expertResult = await researchExpert((toolUse.input as any).topic);
        }

        console.log(`  -> [Butler] Đã nhận báo cáo từ chuyên gia. Đang tổng hợp...`);

        // Tổng hợp câu trả lời
        const finalReport = await anthropic.messages.create({
            model: config.MODEL,
            max_tokens: 500,
            system: "Bạn là Alfred. Báo cáo lại kết quả cho chủ nhân một cách lịch sự dựa trên dữ liệu chuyên gia cung cấp.",
            messages: [
                { role: 'user', content: userPrompt },
                { role: 'assistant', content: butlerDecision.content },
                { role: 'user', content: [{ type: 'tool_result', tool_use_id: toolUse.id, content: expertResult }] }
            ],
            tools: butlerTools
        });

        const finalContent = finalReport?.content && finalReport.content.length > 0 ? finalReport.content[0] : undefined;
        const finalAnswer = finalContent && finalContent.type === 'text' ? finalContent.text : '';
        console.log(`[Butler]:\n${finalAnswer}\n`);
    } else {
        const directContent = butlerDecision?.content && butlerDecision.content.length > 0 ? butlerDecision.content[0] : undefined;
        const finalAnswer = directContent && directContent.type === 'text' ? directContent.text : '';
        console.log(`[Butler Trực tiếp]:\n${finalAnswer}\n`);
    }
}