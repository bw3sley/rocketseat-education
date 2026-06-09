import type { FastifyInstance } from "fastify"
import { z } from "zod"
import type { ZodTypeProvider } from "fastify-type-provider-zod"
import { generateCartChunks } from "./functions/generate-prompt-chunks"
import { allProducts } from "@/db/init"

export const cartChunksRoute = async (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().post("/cart-chunks", {
    schema: {
      title: "Generate Cart Chunks Recommendations",
      description: "Generates product recommendations using chunked prompts",
      body: z.object({
        input: z.string().describe("The shopping cart details to generate recommendations for"),
      }),
      response: {
        201: z.object({
          output: z.array(z.string()).describe("The recommended products for the shopping cart"),
        }).describe("Successful Response"),
        500: z.object({
          message: z.string(),
        }).describe("Internal Server Error"),
      },
    },
  }, async (request, reply) => {
    try {
      const { input } = request.body

      const products = allProducts().map(product => product.name)
      const result = await generateCartChunks(input, products)

      return reply.status(201).send({ output: result })
    } catch (error) {
      return reply.status(500).send({ message: "Failed to generate cart recommendations" })
    }
  })
}
