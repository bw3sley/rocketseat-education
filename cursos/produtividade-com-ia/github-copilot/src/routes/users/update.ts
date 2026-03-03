import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import type { UserController } from '../../controllers/user-controller.js'

export function updateUserRoute(app: FastifyInstance, controller: UserController) {
  app.put(
    '/users/:id',
    {
      schema: {
        params: z.object({ id: z.string() }),
        body: z.object({
          name: z.string().min(1).optional(),
          email: z.string().email().optional(),
        }),
        response: {
          200: z.object({
            id: z.string(),
            name: z.string(),
            email: z.string(),
            createdAt: z.date(),
          }),
        },
      },
    },
    controller.update.bind(controller),
  )
}
