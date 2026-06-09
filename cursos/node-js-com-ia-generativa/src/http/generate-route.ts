import type { FastifyInstance } from "fastify"
import { z } from "zod"
import { generateAIText } from "./functions/generate-ai-text"
import { generateAIStructuredOutputs } from "./functions/generate-ai-structured-outputs"
import { generateProducts } from "./functions/generate-products"

export const generateRoute = async (app: FastifyInstance) => {
  app.post("/generate", {
    schema: {
      title: "Generate AI Text",
      description: "Generates a text using OpenAI's API",
      body: z.object({
        prompt: z.string().describe("The prompt to generate text from"),
        response_type: z.enum(["text", "json", "structured_schema", "function_calling"]).default("text").describe("The format of the response"),
      }),
      response: {
        201: z.object({
          output: z.union([
            z.string(),
            z.object({ capital: z.string(), population: z.number() }),
            z.object({ products: z.array(z.string()) }),
          ]).describe("The generated text or structured output"),
        }).describe("Successful Response"),
        500: z.object({
          message: z.string(),
        }).describe("Internal Server Error"),
      },
    },
  }, async (request, reply) => {
    const { prompt, response_type } = request.body as { prompt: string; response_type: string }

    try {
      let output

      if (response_type === "json") {
        output = await generateAIText(prompt)
      }

      if (response_type === "text") {
        output = await generateAIText(prompt)
      }

      if (response_type === "structured_schema") {
        output = await generateAIStructuredOutputs(prompt)
      }

      if (response_type === "function_calling") {
        output = await generateProducts(prompt)
      }

      if (!output) {
        return reply.status(500).send({ message: "Failed to generate AI text" })
      }

      return reply.status(201).send({ output })
    } catch (error) {
      const message = error instanceof Error ? error.message : "Internal server error"
      return reply.status(500).send({ message })
    }
  })
}
