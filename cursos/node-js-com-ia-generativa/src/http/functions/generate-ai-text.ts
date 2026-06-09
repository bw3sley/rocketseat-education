import { FailedToGenerateAIResponseError } from "../errors/failed-to-generate-ai-response-error";
import { client } from "@/lib/openai";

export const generateAIText = async (prompt: string) => {
    try {
        const response = await client.responses.create({
            model: 'gpt-3.5-turbo',
            max_output_tokens: 128,
            temperature: 0.4,
            text: {
                format: { type: 'text' }
            },
            input: [
                { role: 'system', content: 'You are a helpful assistant.' },
                { role: 'user', content: prompt },
            ],
        })
        
        return response.output_text;
    }

    catch (error) {
        throw new FailedToGenerateAIResponseError();
    }
}