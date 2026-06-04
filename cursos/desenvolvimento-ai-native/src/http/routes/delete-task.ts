import type { FastifyPluginAsync } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { readTasks, writeTasks } from '../../db/client'
import { TaskNotFoundError } from '../errors/task-not-found'
import { taskParamsSchema } from '../schemas/tasks'

type DeleteTaskRouteOptions = {
  dbPath?: string
}

export const deleteTaskRoute: FastifyPluginAsync<DeleteTaskRouteOptions> = async (app, options) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'DELETE',
    url: '/tasks/:id',
    schema: {
      params: taskParamsSchema,
    },
    handler: async (req, reply) => {
      const tasks = await readTasks(options.dbPath)
      const index = tasks.findIndex((item) => item.id === req.params.id)

      if (index === -1) {
        throw new TaskNotFoundError(req.params.id)
      }

      tasks.splice(index, 1)
      await writeTasks(tasks, options.dbPath)

      return reply.code(204).send()
    },
  })
}
