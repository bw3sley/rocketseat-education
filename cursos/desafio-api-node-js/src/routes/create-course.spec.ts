import { expect, it } from "vitest";

import request from "supertest";

import { server } from "../app.ts";

import { faker } from "@faker-js/faker";

import { makeAuthenticatedUser } from "../test/factories/make-user.ts";

it("should be able to create a new course", async () => {
    await server.ready();

    const { token } = await makeAuthenticatedUser("manager");

    const response = await request(server.server)
        .post("/courses")
        .set("Content-Type", "application/json")
        .set("Authorization", token)
        .send({ title: faker.lorem.words(4) });

    expect(response.statusCode).toEqual(201);
    expect(response.body).toEqual({
        courseId: expect.any(String),
    })
})