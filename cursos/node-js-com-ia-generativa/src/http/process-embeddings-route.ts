import type { FastifyInstance } from "fastify"
import { z } from "zod"
import { embedProducts } from "./functions/generate-embeddings"

export const processEmbeddingsRoute = async (app: FastifyInstance) => {
  app.post("/process-embeddings", {
    schema: {
      title: "Process Embeddings",
      description: "Processes the generated embeddings for all products",
      response: {
        204: z.null().describe("No Content - Embeddings processed successfully"),
        500: z.object({
          message: z.string(),
        }).describe("Internal Server Error"),
      },
    },
  }, async (request, reply) => {
    try {
      await embedProducts()

      return reply.status(204).send(null)
    } catch (error) {
      return reply.status(500).send({ message: "Failed to process embeddings" })
    }
  })
}
