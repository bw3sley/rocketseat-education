import type { FastifyInstance } from "fastify";

import type { ZodTypeProvider } from "fastify-type-provider-zod";

import { z } from "zod";

import { generateTranslation } from "../entities/generate-translation";

export async function translateRoutes(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().post("/translate", {
        schema: {
            tags: ["translate"],
            summary: "Translate an image caption from English to Portuguese",
            body: z.object({
                caption: z.string()
            })
        }
    }, async (request, reply) => {
        const { caption } = request.body;

        const result = await generateTranslation(caption);

        return reply.send(result);
    })
}
