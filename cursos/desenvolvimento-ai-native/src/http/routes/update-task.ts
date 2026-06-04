import type { FastifyPluginAsync } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { readTasks, writeTasks } from '../../db/client'
import { TaskNotFoundError } from '../errors/task-not-found'
import { taskParamsSchema, taskSchema, updateTaskBodySchema } from '../schemas/tasks'

type UpdateTaskRouteOptions = {
  dbPath?: string
}

export const updateTaskRoute: FastifyPluginAsync<UpdateTaskRouteOptions> = async (app, options) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'PUT',
    url: '/tasks/:id',
    schema: {
      params: taskParamsSchema,
      body: updateTaskBodySchema,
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
        ...req.body,
        created_at: tasks[index].created_at,
      }

      tasks[index] = updated
      await writeTasks(tasks, options.dbPath)

      return reply.send(updated)
    },
  })
}
