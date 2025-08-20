import { expect, it } from "vitest";

import { server } from "../app.ts";

import request from "supertest";

import { makeCourse } from "../test/factories/make-course.ts";

import { randomUUID } from "node:crypto";

import { makeAuthenticatedUser } from "../test/factories/make-user.ts";

it("it should be able to get courses", async () => {
    await server.ready();

    const titleId = randomUUID();

    // TO-DO: Create a validation for enrollments and create a factory for enrollments
    // TO-DO: Create a validation for orderBy

    const { token } = await makeAuthenticatedUser("manager");

    await makeCourse(titleId);

    const response = await request(server.server)
        .get(`/courses?search=${titleId}`)
        .set("Authorization", token)

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
        total: 1,
        courses: [
            {
                id: expect.any(String),
                title: titleId,
                enrollments: 0
            }
        ]
    })
})