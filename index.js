import OpenAI from "openai";
import "dotenv/config"
const client = new OpenAI({ apiKey: process.env.API_KEY })

async function askNow(prompt) {
    const response = await client.responses.create({
        model: 'gpt-4o-mini',
        input: prompt,
        temperature: 0,
        // max_output_tokens: 50
    })
    console.log("\n=================\n");
    console.log(response.output_text);
    console.log('\nIs there anything you have in mind?\n')
}

process.stdout.write("Hi! Please ask...\n")

process.stdin.on("data", (data) => {
    const prompt = data.toString().trim();
    if (prompt == 'exit') {
        process.exit();
    }
    askNow(prompt)
})
