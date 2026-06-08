import Anthropic from '@anthropic-ai/sdk';

export const butlerTools: Anthropic.Tool[] = [
    {
        name: 'route_to_math_expert',
        description: 'Sử dụng công cụ này khi người dùng yêu cầu giải toán hoặc tính toán con số.',
        input_schema: {
            type: 'object',
            properties: { task: { type: 'string', description: 'Đề bài toán cần giải' } },
            required: ['task']
        }
    },
    {
        name: 'route_to_research_expert',
        description: 'Sử dụng công cụ này khi người dùng hỏi về kiến thức chung, sự kiện lịch sử hoặc thông tin bách khoa.',
        input_schema: {
            type: 'object',
            properties: { topic: { type: 'string', description: 'Chủ đề cần tra cứu' } },
            required: ['topic']
        }
    }
];