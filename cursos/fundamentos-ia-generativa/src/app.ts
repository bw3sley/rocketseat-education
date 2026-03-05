import Fastify from 'fastify'

import {
  serializerCompiler,
  validatorCompiler,
  jsonSchemaTransform,
} from 'fastify-type-provider-zod'

import type { ZodTypeProvider } from 'fastify-type-provider-zod'

import swagger from '@fastify/swagger'

import { feedbackRoutes } from './routes/feedback.routes'

export async function buildApp() {
  const isTest = process.env.NODE_ENV === 'test'

  const logger = isTest
    ? false
    : {
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'HH:MM:ss Z',
            ignore: 'pid,hostname',
          },
        },
      }

  const fastify = Fastify({ logger }).withTypeProvider<ZodTypeProvider>()

  fastify.setValidatorCompiler(validatorCompiler)
  fastify.setSerializerCompiler(serializerCompiler)

  await fastify.register(swagger, {
    openapi: {
      info: {
        title: 'VibeCheck API',
        description: 'Minimal API for anonymous feedback collection with automatic sentiment analysis.',
        version: '1.0.0',
      },
      tags: [
        { name: 'Feedbacks', description: 'Feedback endpoints' },
      ],
    },
    transform: jsonSchemaTransform,
  })

  await fastify.register(import('@scalar/fastify-api-reference'), {
    routePrefix: '/reference',
    configuration: {
      title: 'VibeCheck API',
      theme: 'purple',
    },
  })

  await fastify.register(feedbackRoutes)

  return fastify
}
