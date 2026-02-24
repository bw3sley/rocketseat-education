import { auth } from "@/http/middlewares/auth";

import type { FastifyInstance } from "fastify";

import type { ZodTypeProvider } from "fastify-type-provider-zod";

import { roleSchema } from "@saas/auth";

import z from "zod";

export async function getMembership(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().register(auth).get("/organizations/:slug/membership", {
        schema: {
            tags: ["Organizations"],
            summary: "Get user's membership in an organization",
            security: [{ bearerAuth: [] }],
            params: z.object({
                slug: z.string()
            }),
            response: {
                200: z.object({
                    membership: z.object({
                        id: z.uuid(),
                        userId: z.uuid(),
                        role: roleSchema,
                        organizationId: z.uuid(),
                    })
                })
            }
        }
    }, async (request) => {
        const { slug } = request.params;

        const { membership } = await request.getUserMembership(slug);

        return {
            membership: {
                id: membership.id,
                userId: membership.userId,
                role: membership.role,
                organizationId: membership.organizationId,
            }
        }
    })
}