import 'dotenv/config';
import { OpenAI } from "openai/client.js"
import { encoding_for_model } from 'tiktoken';

const API_key = process.env.API_KEY
const prompt = 'what is coding'
const model = 'gpt-4o-mini'
const client = new OpenAI({ apiKey: API_key })
const response = await client.responses.create({
    model,
    input: [
        { role: 'system', content: 'Answer in 10 words' },
        { role: 'user', content: prompt }
    ]
})

console.log(response.output_text)

function calculateToken() {
    const encoder = encoding_for_model(model)
    const tokenData = encoder.encode(prompt)
    console.log(tokenData)

}

calculateToken()