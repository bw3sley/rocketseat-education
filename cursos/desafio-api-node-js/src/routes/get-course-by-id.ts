import z from "zod";

import { db } from "../database/client.ts";

import { courses } from "../database/schema.ts";

import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";

import { eq } from "drizzle-orm";

import { checkRequestJWT } from "../hooks/check-request-jwt.ts";
import { checkUserRole } from "../hooks/check-role.ts";

import { getAuthenticatedUserFromRequest } from "../utils/get-authenticated-user-from-request.ts";

export const getCourseById: FastifyPluginAsyncZod = async (server) => {
server.get("/courses/:id", {
    preHandler: [
        checkRequestJWT,
        checkUserRole("student")
    ],

    schema: {
        tags: ["courses"],
        summary: "Get course by ID",
        params: z.object({
            id: z.uuid()
        }),
        response: {
            200: z.object({
                course: z.object({
                    id: z.uuid(),
                    title: z.string(),
                    description: z.string().nullable()
                })
            }),

            404: z.object({
                message: z.string()
            })
        }
    }
}, async (request, reply) => {
    const courseId = request.params.id;

    const result = await db.select().from(courses).where(eq(courses.id, courseId));

    if (result.length > 0) {
        return reply.send({ course: result[0] });
    }

    return reply.status(404).send({ message: "Course not found!" });
})
}