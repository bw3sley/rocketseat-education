import { fastify } from "fastify";

import { fastifyCors } from "@fastify/cors";

import fastifySwagger from "@fastify/swagger";

import fastifySwaggerUi from "@fastify/swagger-ui";

import { serializerCompiler, validatorCompiler, jsonSchemaTransform } from "fastify-type-provider-zod";

import type { ZodTypeProvider } from "fastify-type-provider-zod";

import { translateRoutes } from "./http/translate";

const server = fastify({
    logger: {
        level: "info",
        transport: {
            target: "pino-pretty",
            options: {
                translateTime: "HH:MM:ss Z",
                ignore: "pid,hostname",
            },
        },
    },
}).withTypeProvider<ZodTypeProvider>();

server.setSerializerCompiler(serializerCompiler);
server.setValidatorCompiler(validatorCompiler);

server.register(fastifyCors, {
    origin: "*"
});

server.register(fastifySwagger, {
    openapi: {
        info: {
            title: "Caption Generator API",
            version: "1.0.0"
        }
    },
    transform: jsonSchemaTransform
});

server.register(fastifySwaggerUi, {
    routePrefix: "/docs"
});

server.register(translateRoutes);

server.listen({
    host: "0.0.0.0",
    port: 3000
}).then(() => {
    server.log.info("🔥 HTTP server running!")
})
