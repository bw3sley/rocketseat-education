import type { FastifyPluginAsync } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { randomUUID } from 'node:crypto'
import { readTasks, writeTasks } from '../../db/client'
import { createTaskBodySchema, taskSchema } from '../schemas/tasks'

type CreateTaskRouteOptions = {
  dbPath?: string
}

export const createTaskRoute: FastifyPluginAsync<CreateTaskRouteOptions> = async (app, options) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'POST',
    url: '/tasks',
    schema: {
      body: createTaskBodySchema,
      response: {
        201: taskSchema,
      },
    },
    handler: async (req, reply) => {
      const tasks = await readTasks(options.dbPath)
      const task = {
        id: randomUUID(),
        title: req.body.title,
        description: req.body.description ?? '',
        created_at: new Date().toISOString(),
        completed_at: null,
      }

      tasks.push(task)
      await writeTasks(tasks, options.dbPath)

      return reply.code(201).send(task)
    },
  })
}
