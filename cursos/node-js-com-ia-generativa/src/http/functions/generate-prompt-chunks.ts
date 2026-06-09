import { client } from "@/lib/openai";
import { zodTextFormat } from "openai/helpers/zod.mjs";
import { productSchema } from "./generate-products";
import z from "zod";

export const generatePromptChunks = async (products: string[]) => {
    const chunkSize = 10;

    const chunks: string[] = []

    for (let counter = 0; counter < products.length; counter += chunkSize) {
        chunks.push(`
            Retorne uma lista de até 5 produtos que satisfação a necessidade do usuário. 

            Os produtos disponíveis são os seguintes: ${JSON.stringify(products.slice(counter, counter + chunkSize))}
        `)
    }

    return chunks;
}

export const generateCartChunks = async (input: string, products: string[]) => {
    const chunks = await generatePromptChunks(products);

    const ingredients = await client.responses.create({
        input,
        model: "gpt-3.5-turbo",
        instructions: `Retorne uma lista de até 5 ingredientes que satisfação a necessidade do usuário.
            1. Divida o prato em components principais.
            2. Para cada componente, forneça uma lista de ingredientes que podem ser usados para prepará-lo.
        `,
        text: {
            format: zodTextFormat(z.object({
                ingredients: z.array(z.string())
            }), "recipe")
        }        
    })

    const promises = chunks.map(chunk => {
        return client.responses.parse({
            model: "gpt-4.1-nano",
            instructions: chunk,
            input: `${input}: ingredientes necessários: ${ingredients}`,
            text: {
                format: zodTextFormat(productSchema, "cart")
            }
        })
    })

    const results = await Promise.all(promises);

    return results
        .filter((result): result is typeof result & { output_parsed: { products: string[] } } => result.output_parsed !== null)
        .flatMap(result => result.output_parsed.products)
}