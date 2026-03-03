import { fastify } from "fastify";

import { type ZodTypeProvider, serializerCompiler, jsonSchemaTransform, validatorCompiler } from "fastify-type-provider-zod";

import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUI from "@fastify/swagger-ui"

import fastifyCors from "@fastify/cors";

import fastifyJwt from "@fastify/jwt";

import { z } from "zod";

import { randomUUID } from "node:crypto";

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.register(fastifyCors);

app.register(fastifyJwt, {
  secret: "my-super-secret",
})

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

const USERNAME = "bw3sley";
const PASSWORD = "P@ssw0rd";

app.post("/sessions", {
    schema: {
        body: z.object({
            username: z.string(),
            password: z.string(),
        }),
        response: {
            201: z.object({
                token: z.string(),
            }),

            401: z.object({
                message: z.string(),
            }),
        }
    }
}, async (request, reply) => {
  const { username, password } = request.body;

  if (username === USERNAME && password === PASSWORD) {
    const token = await reply.jwtSign(
      {
        sub: randomUUID(),
      },

      {
        sign: {
          expiresIn: "7d",
        }
      }
    );

    return { token };
  }

  reply.status(401).send({ message: "Invalid credentials" });
});

app.post("/password/recover", {
    schema: {
        body: z.object({
            email: z.email(),
        }),
        response: {
            204: z.null(),
        }
    }
}, async (request, reply) => {
  const { email } = request.body;

  if (!email.includes(USERNAME)) {
    return reply.status(204).send(null);
  }

  console.log(`Sending password recovery email to ${email} with instructions to reset the password.`);

  return reply.status(204).send(null);
})

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "Login API",
      description: "API for user login",
      version: "1.0.0"
    },

    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },

  transform: jsonSchemaTransform,
});

app.register(fastifySwaggerUI, {
  routePrefix: "/docs",
});

app.listen({ port: 3333, host: "0.0.0.0" }).then(() => {
  console.log("Server is running on http://localhost:3333");
})