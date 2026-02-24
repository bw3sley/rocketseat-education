import { auth } from "@/http/middlewares/auth";

import { prisma } from "@/lib/prisma";

import type { FastifyInstance } from "fastify";

import type { ZodTypeProvider } from "fastify-type-provider-zod";

import { z } from "zod";

import { BadRequestError } from "../_errors/bad-request-error";

import { roleSchema } from "@saas/auth";

export async function getInvite(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().get("/invites/:inviteId", {
        schema: {
            tags: ['Invites'],
            summary: 'Get an invite details',
            params: z.object({
                inviteId: z.uuid(),
            }),
            response: {
                200: z.object({
                    invite: z.object({
                        id: z.string(),
                        email: z.string(),
                        role: roleSchema,
                        createdAt: z.date(),
                        author: z.object({
                            id: z.string(),
                            name: z.string().nullable(),
                            avatarUrl: z.url().nullable(),
                        }).nullable(),
                        organization: z.object({
                            name: z.string()
                        })
                    })
                })
            }
        }
    }, async (request) => {
        const { inviteId } = request.params;

        const invite = await prisma.invite.findUnique({
            select: {
                id: true,
                email: true,
                role: true,
                createdAt: true,

                author: {
                    select: {
                        id: true,
                        name: true,
                        avatarUrl: true,
                    }
                },

                organization: {
                    select: {
                        name: true
                    }
                }
            },

            where: { id: inviteId }
        });

        if (!invite) {
            throw new BadRequestError("Invite not found.");
        }

        return { invite };
    });
}