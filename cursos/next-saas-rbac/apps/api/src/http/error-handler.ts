import type { FastifyInstance } from "fastify";

import { BadRequestError } from "@/http/routes/_errors/bad-request-error";
import { UnauthorizedError } from "@/http/routes/_errors/unauthorized-error";

import { hasZodFastifySchemaValidationErrors } from "fastify-type-provider-zod";

type FastifyErrorHandler = FastifyInstance["errorHandler"]

export const errorHandler: FastifyErrorHandler = (error, request, reply) => {
 if (hasZodFastifySchemaValidationErrors(error)) {
    return reply.code(400).send({
      errors: error.validation.map((error) => error.params.issue),
      message: 'Validation Error',
    })
  }

  if (error instanceof BadRequestError) {
    reply.status(400).send({ message: error.message });
  }

  if (error instanceof UnauthorizedError) {
    reply.status(401).send({ message: error.message });
  }

  console.error(error);

  // TO-DO: Send error to some observability platform

  reply.status(500).send({ message: "Internal server error" })
}