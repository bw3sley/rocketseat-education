import type { FastifyPluginAsync } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { readTasks } from '../../db/client'
import { taskSchema } from '../schemas/tasks'

type ListTasksRouteOptions = {
  dbPath?: string
}

export const listTasksRoute: FastifyPluginAsync<ListTasksRouteOptions> = async (app, options) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'GET',
    url: '/tasks',
    schema: {
      response: {
        200: taskSchema.array(),
      },
    },
    handler: async (_req, reply) => {
      const tasks = await readTasks(options.dbPath)
      return reply.send(tasks)
    },
  })
}
