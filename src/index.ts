import { runButler } from './agents/butler.js';
import * as readline from 'readline';

async function main() {
    console.log('=== Chào mừng bạn đến với Butler Orchestration System ===');
    console.log('Butler (Alfred) sẽ giúp bạn giải đáp các câu hỏi về toán học và nghiên cứu.');
    console.log('Nhập "exit" hoặc "quit" để thoát chương trình.\n');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const askQuestion = (): Promise<void> => {
        return new Promise((resolve) => {
            rl.question('Bạn: ', async (input) => {
                const trimmedInput = input.trim();

                if (trimmedInput.toLowerCase() === 'exit' || trimmedInput.toLowerCase() === 'quit') {
                    console.log('\nAlfred: Tạm biệt, chủ nhân! Hẹn gặp lại.');
                    rl.close();
                    resolve();
                    return;
                }

                if (trimmedInput === '') {
                    console.log('Vui lòng nhập một câu hỏi hoặc nhập "exit" để thoát.\n');
                    askQuestion();
                    resolve();
                    return;
                }

                await runButler(trimmedInput);
                askQuestion();
                resolve();
            });
        });
    };

    await askQuestion();
}

main().catch(console.error);