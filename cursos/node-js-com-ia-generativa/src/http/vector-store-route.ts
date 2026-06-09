import type { FastifyInstance } from "fastify"
import { z } from "zod"
import { createVectorStore } from "./functions/generate-products"

export const vectorStoreRoute = async (app: FastifyInstance) => {
  app.post("/vector-store", {
    schema: {
      title: "Create Vector Store",
      description: "Creates a vector store for product embeddings",
      response: {
        201: z.null().describe("Vector store created successfully"),
        500: z.object({
          message: z.string(),
        }).describe("Internal Server Error"),
      },
    },
  }, async (request, reply) => {
    try {
      await createVectorStore()

      return reply.status(201).send(null)
    } catch (error) {
      return reply.status(500).send({ message: "Failed to create vector store" })
    }
  })
}
