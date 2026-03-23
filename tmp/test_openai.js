require('dotenv').config();
const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

async function test() {
    console.log('Testing OpenAI API with key:', process.env.OPENAI_API_KEY.substring(0, 15) + '...');
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [{ role: 'user', content: 'Say "OpenAI is working"' }],
            max_tokens: 10
        });
        console.log('Success! Response:', response.choices[0].message.content);
    } catch (err) {
        console.error('OpenAI failed:', err.message);
        if (err.response) {
            console.error('Status:', err.response.status);
            console.error('Data:', err.response.data);
        }
    }
}

test();
