import { fastifyCors } from "@fastify/cors";
import { fastifyMultipart } from "@fastify/multipart";
import { fastifySwagger } from "@fastify/swagger";
import scalarUI from "@scalar/fastify-api-reference";
import { fastify } from "fastify";
import {
	hasZodFastifySchemaValidationErrors,
	serializerCompiler,
	validatorCompiler,
} from "fastify-type-provider-zod";
import { exportUploadsRoute } from "./routes/export-uploads";
import { getUploadsRoute } from "./routes/get-uploads";
import { uploadImageRoute } from "./routes/upload-image";
import { transformSwaggerSchema } from "./transform-swagger-schema";
import { healthCheckRoute } from "./routes/health-check";
import { log } from "../logger";
import { secret } from "../secret";

const server = fastify();

server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);

server.setErrorHandler((error, _, reply) => {
	if (hasZodFastifySchemaValidationErrors(error)) {
		log.error(error.validation);

		return reply.status(400).send({
			message: "Validation error",
			issues: error.validation,
		});
	}

	// TO-DO: Enviar o erro p/ alguma ferramenta de observabilidade (Sentry/Datadog/Grafana/OTel)

	log.error(error);

	return reply.status(500).send({
		message: "Internal server error",
	});
});

server.register(fastifyCors, { origin: "*" });

server.register(fastifyMultipart);

server.register(fastifySwagger, {
	openapi: {
		info: {
			title: "Upload Server",
			version: "1.0.0",
		},
	},

	transform: transformSwaggerSchema,
});

server.get("/openapi.json", () => server.swagger());

server.register(scalarUI, {
	routePrefix: "/docs",
	configuration: {
		layout: "modern" 
	}
});

server.register(getUploadsRoute);
server.register(uploadImageRoute);
server.register(exportUploadsRoute);
server.register(healthCheckRoute);


server.listen({ port: 3333, host: "0.0.0.0" }).then(async () => {
	await secret.read("/secret/data/rocketseat-upload-widget-staging");
	
	log.info("HTTP server running on http://localhost:3333");

	log.info("API documentation available on http://localhost:3333/docs");
});
