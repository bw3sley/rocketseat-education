import { expect, it } from "vitest";

import { server } from "../app.ts";

import request from "supertest";

import { makeCourse } from "../test/factories/make-course.ts";
import { makeAuthenticatedUser } from "../test/factories/make-user.ts";

import { randomUUID } from "node:crypto";

it("should be able to get a course by id", async () => {
    await server.ready();

    const { token } = await makeAuthenticatedUser("student");

    const course = await makeCourse();

    const response = await request(server.server)
        .get(`/courses/${course.id}`)
        .set("Authorization", token);

    expect(response.statusCode).toEqual(200);
    expect(response.body).toEqual({
        course: {
            id: expect.any(String),
            title: expect.any(String),
            description: null
        }
    })
})

it("should be able to return 404 for non existing courses", async () => {
    await server.ready();

    const { token } = await makeAuthenticatedUser("student");

    await makeCourse();

    const response = await request(server.server)
        .get(`/courses/${randomUUID()}`)
        .set("Authorization", token);

    expect(response.statusCode).toEqual(404);
})