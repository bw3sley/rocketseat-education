import type { FastifyInstance } from "fastify"
import { z } from "zod"
import { createReadStream } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { uploadFile } from "./functions/generate-products"

export const uploadFileRoute = async (app: FastifyInstance) => {
  app.post("/upload-file", {
    schema: {
      title: "Upload File",
      description: "Uploads a file to be processed for embeddings",
      response: {
        201: z.null().describe("File uploaded successfully"),
        500: z.object({
          message: z.string(),
        }).describe("Internal Server Error"),
      },
    },
  }, async (request, reply) => {
    try {
      const file = createReadStream(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "static", "recipes.md"))

      await uploadFile(file)

      return reply.status(201).send(null)
    } catch (error) {
      return reply.status(500).send({ message: "Failed to upload file" })
    }
  })
}
