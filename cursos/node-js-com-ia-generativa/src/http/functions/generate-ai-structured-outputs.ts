import { zodTextFormat } from "openai/helpers/zod.mjs";
import { client } from "@/lib/openai";
import z from "zod";
import { FailedToGenerateAIResponseError } from "../errors/failed-to-generate-ai-response-error";

const capitalSchema = z.object({
    capital: z.string(),
    population: z.number(),
});

export type CapitalSchema = z.infer<typeof capitalSchema>;

export const generateAIStructuredOutputs = async (prompt: string) => {
    try {
        const response = await client.responses.parse({
            model: 'gpt-4o-mini',
            max_output_tokens: 128,
            input: [
                { role: 'system', content: 'You are a helpful assistant.' },
                { role: 'user', content: prompt },
            ],
            text: {
                format: zodTextFormat(capitalSchema, "output")
            }
        })
    
        return response.output_parsed;
    }

    catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        throw new FailedToGenerateAIResponseError(message);
    }
}