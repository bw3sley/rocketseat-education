import type { FastifyPluginAsync } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { readTasks, writeTasks } from '../../db/client'
import { TaskNotFoundError } from '../errors/task-not-found'
import { patchTaskBodySchema, taskParamsSchema, taskSchema } from '../schemas/tasks'

type PatchTaskRouteOptions = {
  dbPath?: string
}

export const patchTaskRoute: FastifyPluginAsync<PatchTaskRouteOptions> = async (app, options) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'PATCH',
    url: '/tasks/:id',
    schema: {
      params: taskParamsSchema,
      body: patchTaskBodySchema,
      response: {
        200: taskSchema,
      },
    },
    handler: async (req, reply) => {
      const tasks = await readTasks(options.dbPath)
      const index = tasks.findIndex((item) => item.id === req.params.id)

      if (index === -1) {
        throw new TaskNotFoundError(req.params.id)
      }

      const updated = {
        ...tasks[index],
        ...req.body,
      }

      tasks[index] = updated
      await writeTasks(tasks, options.dbPath)

      return reply.send(updated)
    },
  })
}
