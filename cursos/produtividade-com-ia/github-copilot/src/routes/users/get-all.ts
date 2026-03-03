import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import type { UserController } from '../../controllers/user-controller.js'

export function getAllUsersRoute(app: FastifyInstance, controller: UserController) {
  app.get(
    '/users',
    {
      schema: {
        response: {
          200: z.array(
            z.object({
              id: z.string(),
              name: z.string(),
              email: z.string(),
              createdAt: z.date(),
            }),
          ),
        },
      },
    },
    controller.getAll.bind(controller),
  )
}
