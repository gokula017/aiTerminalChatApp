import 'dotenv/config';
import { OpenAI } from "openai/client.js"
import { encoding_for_model } from 'tiktoken';

const API_key = process.env.API_KEY
const prompt = 'How are you'
const model = 'gpt-4o-mini'
const client = new OpenAI({ apiKey: API_key })
const response = await client.responses.create({
    model,
    input: [
        // { role: 'system', content: 'Answer in 10 words' },
        { role: 'user', content: prompt },
        // { role: 'developer', content: '' },
        // { role: 'assistant', content: '' },
        // { role: 'tool', content: '' },
    ],
    // temperature: 0, // value from 0-2 for randomness in answer
    // max_output_tokens:20, //max output tokens
    // store: true //show stored result using id 
})

console.log(response.output_text)

// const old_response = await client.responses.retrieve("resp_0824ec5ee883b6810068cae7e29ef48195b1a398062a447bac")
// console.log(old_response.out)