import { fastify } from "fastify";

import { serializerCompiler, validatorCompiler, jsonSchemaTransform } from "fastify-type-provider-zod";

import ScalarApiReference from "@scalar/fastify-api-reference";

import { fastifyCors } from "@fastify/cors";

import { fastifySwagger } from "@fastify/swagger";

import { env } from "./env";

import { listWebhooks } from "./routes/list-webhooks";
import { getWebhook } from "./routes/get-webhook";
import { deleteWebhook } from "./routes/delete-webhook";
import { captureWebhook } from "./routes/capture-webhook";
import { generateHandler } from "./routes/generate-handler";

const app = fastify();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(fastifyCors, {
  origin: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
})

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "Webhook Inspector API",
      description: "API for capturing and inspecting webhooks requests",
      version: "1.0.0",
    }
  },

  transform: jsonSchemaTransform,
})

app.register(ScalarApiReference, {
  routePrefix: "/docs",
})

app.register(listWebhooks);
app.register(getWebhook);
app.register(deleteWebhook);
app.register(captureWebhook);
app.register(generateHandler);

app.listen({ port: env.PORT, host: "0.0.0.0" }).then(() => {
	console.log(`🔥 HTTP server is running at http://localhost:${env.PORT}!`);

  console.log(`📚 Docs available at http://localhost:${env.PORT}/docs`);
});
