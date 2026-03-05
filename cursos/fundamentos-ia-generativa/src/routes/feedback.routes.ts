import { z } from 'zod'
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { createFeedbackHandler } from '../controllers/feedback.controller'

const createFeedbackBodySchema = z.object({
  content: z
    .string({ required_error: 'Content is required' })
    .min(10, 'Feedback must be between 10 and 500 characters')
    .max(500, 'Feedback must be between 10 and 500 characters'),
})

const feedbackResponseSchema = z.object({
  id: z.string().uuid(),
  content: z.string(),
  sentiment: z.enum(['POSITIVE', 'NEUTRAL', 'NEGATIVE']),
  createdAt: z.string().datetime(),
})

const errorResponseSchema = z.object({
  error: z.string(),
})

export const feedbackRoutes: FastifyPluginAsyncZod = async (fastify) => {
  fastify.post('/feedbacks', {
    schema: {
      summary: 'Submit a feedback',
      description: 'Receives an anonymous feedback message and automatically classifies its sentiment.',
      tags: ['Feedbacks'],
      body: createFeedbackBodySchema,
      response: {
        201: feedbackResponseSchema.describe('Feedback created successfully'),
        400: errorResponseSchema.describe('Validation error'),
      },
    },
    handler: createFeedbackHandler,
  })
}
