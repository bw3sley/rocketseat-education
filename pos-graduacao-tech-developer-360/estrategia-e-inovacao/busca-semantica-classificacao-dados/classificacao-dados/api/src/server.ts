import fastify from "fastify"
import fastifyCors from "@fastify/cors"
import fastifySwagger from "@fastify/swagger"
import fastifySwaggerUi from "@fastify/swagger-ui"
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod"
import { z } from "zod/v4"

import { classify as knnClassifier } from "./http/knn"
import { classify as llmClassifier } from "./http/llm"

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(fastifyCors, { origin: "*" })

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "Image classification API",
      description: "Classify an image as a cat or dog using KNN or an LLM.",
      version: "1.0.0",
    },
  },
  transform: jsonSchemaTransform,
})

app.register(fastifySwaggerUi, { routePrefix: "/docs" })

app.after(() => {
  app.post("/classify", {
    schema: {
      operationId: "classifyImage",
      summary: "Classify an image",
      description: "Classify an image URL as a cat or dog with the selected method.",
      tags: ["Classification"],
      body: z.object({
        method: z.enum(["knn", "llm"]),
        imageUrl: z.url(),
      }).meta({ title: "Image classification request" }),
      response: {
        200: z.object({ classification: z.enum(["cat", "dog"]) }).meta({ title: "Image classification result" }),
        400: z.object({
          statusCode: z.number(),
          code: z.string(),
          error: z.string(),
          message: z.string(),
        }),
        500: z.object({ error: z.string() }),
      },
    },
  }, async (request, reply) => {
    const { method, imageUrl } = request.body

    try {
      const classification = method === "knn"
        ? await knnClassifier(imageUrl, 5)
        : await llmClassifier(imageUrl)

      return reply.send({ classification })
    } catch (error) {
      request.log.error(error, "Error classifying image")
      return reply.status(500).send({ error: "Internal server error" })
    }
  })
})

app.listen({ port: 3000, host: "0.0.0.0" }).catch((error: unknown) => {
  app.log.error(error)
  process.exitCode = 1
})
