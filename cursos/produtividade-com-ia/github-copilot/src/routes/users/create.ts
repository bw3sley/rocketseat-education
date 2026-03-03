import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import type { UserController } from '../../controllers/user-controller.js'

export function createUserRoute(app: FastifyInstance, controller: UserController) {
  app.post(
    '/users',
    {
      schema: {
        body: z.object({
          name: z.string().min(1),
          email: z.string().email(),
        }),
        response: {
          201: z.object({
            id: z.string(),
            name: z.string(),
            email: z.string(),
            createdAt: z.date(),
          }),
        },
      },
    },
    controller.create.bind(controller),
  )
}
