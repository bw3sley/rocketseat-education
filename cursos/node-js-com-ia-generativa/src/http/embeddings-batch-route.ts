import type { FastifyInstance } from "fastify"
import { z } from "zod"
import type { ZodTypeProvider } from "fastify-type-provider-zod"
import { allProducts, startEmbedding } from "../db/init"
import { createEmbeddingsBatchFile, createEmbeddingsBatch, processEmbeddingsBatchResult } from "./functions/generate-batch-embeddings"

export const embeddingsBatchRoute = async (app: FastifyInstance) => {
  app.post("/embeddings-batch", {
    schema: {
      title: "Create Embeddings Batch",
      description: "Create a batch of embeddings for a list of products",
    },
  }, async (request, reply) => {
    const file = await createEmbeddingsBatchFile(
      allProducts().map(product => `${product.name}: ${product.description}`)
    )

    const batch = await createEmbeddingsBatch(file.id)

    return reply.send(batch)
  })

  app.withTypeProvider<ZodTypeProvider>().post("/embeddings-batch/result/:id", {
    schema: {
      title: "Process Embeddings Batch Result",
      description: "Process the result of a batch embedding job",
      params: z.object({
        id: z.string(),
      }),
    },
  }, async (request, reply) => {
    const { id } = request.params

    const results = await processEmbeddingsBatchResult(id)

    if (!results) {
      return reply.status(400).send({ message: "Batch not yet completed" })
    }

    for (const result of results) {
      startEmbedding(result.id, result.embeddings)
    }

    return reply.status(201).send(results)
  })
}
