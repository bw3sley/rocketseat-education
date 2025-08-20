import z from "zod";

import { db } from "../database/client.ts";

import { courses } from "../database/schema.ts";

import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";

import { checkRequestJWT } from "../hooks/check-request-jwt.ts";
import { checkUserRole } from "../hooks/check-role.ts";

export const createCourseRoute: FastifyPluginAsyncZod = async (server) => {
    server.post("/courses", {
        preHandler: [
            checkRequestJWT,
            checkUserRole("manager")
        ],

        schema: {
            tags: ["courses"],
            summary: "Create a new course",
            body: z.object({
                title: z.string().min(5, "Title must be at least 5 characters long"),
            }),
            response: {
                201 : z.object({ courseId: z.uuid() }).describe("Course created successfully"),
            }
        }
    }, async (request, reply) => {
        const courseTitle = request.body.title;
        
        const result = await db.insert(courses).values({
            title: courseTitle,
            description: null
        }).returning(); 

        return reply.status(201).send({ courseId: result[0].id });
    })
}