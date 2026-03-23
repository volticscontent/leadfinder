require('dotenv').config();
const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY.trim(),
});

async function test() {
    console.log('Testing simple request with key:', process.env.OPENAI_API_KEY.substring(0, 15) + '...');
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o-mini', // Trying a cheaper/more available model
            messages: [{ role: 'user', content: 'Oi' }],
            max_tokens: 5
        });
        console.log('Success! Response:', response.choices[0].message.content);
    } catch (err) {
        console.error('OpenAI failed:', err.message);
    }
}

test();
