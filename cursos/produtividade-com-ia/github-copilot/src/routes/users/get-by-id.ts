import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import type { UserController } from '../../controllers/user-controller.js'

export function getUserByIdRoute(app: FastifyInstance, controller: UserController) {
  app.get(
    '/users/:id',
    {
      schema: {
        params: z.object({ id: z.string() }),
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
    controller.getById.bind(controller),
  )
}
