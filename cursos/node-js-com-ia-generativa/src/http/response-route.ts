import type { FastifyInstance } from "fastify"
import { z } from "zod"
import { generateCart } from "./functions/generate-products"
import { allProducts } from "@/db/init"

export const responseRoute = async (app: FastifyInstance) => {
  app.post("/response", {
    schema: {
      title: "Generate Cart Recommendations",
      description: "Generates product recommendations for a shopping cart using OpenAI's API",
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
      const { input } = request.body as { input: string }

      const cart = await generateCart(input, allProducts().map(product => product.name))

      if (!cart) {
        return reply.status(500).send({ message: "Failed to generate cart recommendations" })
      }

      return reply.status(201).send({ output: cart })
    } catch (error) {
      return reply.status(500).send({ message: "Failed to generate cart recommendations" })
    }
  })
}
