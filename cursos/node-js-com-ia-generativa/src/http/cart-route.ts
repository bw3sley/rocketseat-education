import type { FastifyInstance } from "fastify"
import { z } from "zod"
import { generateEmbeddings } from "./functions/generate-embeddings"
import { similaritySearch } from "@/db/init"
import type { ZodTypeProvider } from "fastify-type-provider-zod"

export const cartRoute = async (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().post("/cart", {
    schema: {
      title: "Generate Cart Recommendations",
      description: "Generates product recommendations for a shopping cart using OpenAI's API",
      body: z.object({
        input: z.string().describe("The shopping cart details to generate recommendations for"),
      }),
      response: {
        201: z.object({
          output: z.array(z.object({
            name: z.string(),
            similarity: z.number(),
          })).describe("The recommended products for the shopping cart"),
        }).describe("Successful Response"),
        500: z.object({
          message: z.string(),
        }).describe("Internal Server Error"),
      },
    },
  }, async (request, reply) => {
    const { input } = request.body

    const embedding = await generateEmbeddings(input)

    if (!embedding) {
      return reply.status(500).send({ message: "Failed to generate embeddings for the input" })
    }

    const products = await similaritySearch(embedding)

    return reply.status(201).send({ output: products.map(product => ({ name: product.name, similarity: product.similarity })) })
  })
}
