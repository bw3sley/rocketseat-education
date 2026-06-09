import type { FastifyInstance } from "fastify"
import { z } from "zod"
import { generateEmbeddings } from "./functions/generate-embeddings"
import type { ZodTypeProvider } from "fastify-type-provider-zod"

export const embeddingsRoute = async (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().post("/embeddings", {
    schema: {
      title: "Generate Embeddings",
      description: "Generates embeddings for a given input using OpenAI's API",
      body: z.object({
        input: z.string().describe("The text to generate embeddings for"),
      }),
      response: {
        204: z.null().describe("No Content - Embeddings generated successfully"),
        500: z.object({
          message: z.string(),
        }).describe("Internal Server Error"),
      },
    },
  }, async (request, reply) => {
    const { input } = request.body

    try {
      await generateEmbeddings(input)

      return reply.status(204).send(null)
    } catch (error) {
      return reply.status(500).send({ message: "Failed to generate embeddings" })
    }
  })
}
