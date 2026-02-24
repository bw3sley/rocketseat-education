import { auth } from "@/http/middlewares/auth";

import { prisma } from "@/lib/prisma";

import type { FastifyInstance } from "fastify";

import type { ZodTypeProvider } from "fastify-type-provider-zod";

import { z } from "zod";

import { getUserPermissions } from "@/utils/get-user-permissions";

import { UnauthorizedError } from "../_errors/unauthorized-error";
import { BadRequestError } from "../_errors/bad-request-error";

import { projectSchema, roleSchema } from "@saas/auth";

export async function updateMember(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().register(auth).put("/organizations/:slug/members/:memberId", {
        schema: {
            tags: ['Members'],
            summary: 'Update a member',
            security: [
                { bearerAuth: [] }
            ],
            params: z.object({
                slug: z.string(),
                memberId: z.uuid(),
            }),
            body: z.object({
                role: roleSchema,
            }),
            response: {
                204: z.null()
            }
        }
    }, async (request, reply) => {
        const { slug, memberId } = request.params;

        const userId = await request.getCurrentUserId();

        const { membership, organization } = await request.getUserMembership(slug);

        const { cannot } = getUserPermissions(userId, membership.role);

        if (cannot("update", "User")) {
            throw new UnauthorizedError("You are not allowed to update this member.");
        }

        const { role } = request.body;

        await prisma.member.update({
            data: {
                role,
            },
            
            where: {
                id: memberId,
                organizationId: organization.id,
            }
        })

        return reply.status(204).send();
    });
}