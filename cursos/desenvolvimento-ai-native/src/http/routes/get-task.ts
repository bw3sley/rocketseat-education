import type { FastifyPluginAsync } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { readTasks } from '../../db/client'
import { TaskNotFoundError } from '../errors/task-not-found'
import { taskParamsSchema, taskSchema } from '../schemas/tasks'

type GetTaskRouteOptions = {
  dbPath?: string
}

export const getTaskRoute: FastifyPluginAsync<GetTaskRouteOptions> = async (app, options) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'GET',
    url: '/tasks/:id',
    schema: {
      params: taskParamsSchema,
      response: {
        200: taskSchema,
      },
    },
    handler: async (req, reply) => {
      const tasks = await readTasks(options.dbPath)
      const task = tasks.find((item) => item.id === req.params.id)

      if (!task) {
        throw new TaskNotFoundError(req.params.id)
      }

      return reply.send(task)
    },
  })
}
