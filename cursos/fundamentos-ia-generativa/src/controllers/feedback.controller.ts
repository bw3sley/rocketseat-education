import type { FastifyReply, FastifyRequest } from 'fastify'
import { createFeedback } from '../services/feedback.service'

interface CreateFeedbackBody {
  content: string
}

export async function createFeedbackHandler(
  request: FastifyRequest<{ Body: CreateFeedbackBody }>,
  reply: FastifyReply
): Promise<void> {
  const { content } = request.body
  const feedback = createFeedback(content)
  reply.status(201).send(feedback)
}
