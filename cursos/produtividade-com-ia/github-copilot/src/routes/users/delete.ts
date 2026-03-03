import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import type { UserController } from '../../controllers/user-controller.js'

export function deleteUserRoute(app: FastifyInstance, controller: UserController) {
  app.delete(
    '/users/:id',
    {
      schema: {
        params: z.object({ id: z.string() }),
        response: { 204: z.null() },
      },
    },
    controller.delete.bind(controller),
  )
}
