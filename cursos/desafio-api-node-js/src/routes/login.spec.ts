import { expect, it } from "vitest";

import request from "supertest";

import { server } from "../app.ts";

import { makeUser } from "../test/factories/make-user.ts";

it("should be able to login", async () => {
    await server.ready();

    const { user, passwordBeforeHash } = await makeUser();

    console.log(passwordBeforeHash);

    const response = await request(server.server)
        .post("/sessions")
        .set("Content-Type", "application/json")
        .send({ 
            email: user.email, 
            password: passwordBeforeHash
        });

    expect(response.statusCode).toEqual(200);
    expect(response.body).toEqual({
        token: expect.any(String),
    })
})