import express from "express";
import Fastify from "fastify";
import fastifyExpress from "@fastify/express";

export async function makeFastifyApp(prefix, router) {
    const app = Fastify();

    await app.register(fastifyExpress);

    app.use(express.json());
    app.use(prefix, router);

    await app.ready();

    return app;
}
