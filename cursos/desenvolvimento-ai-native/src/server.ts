import fastify from 'fastify'
import cors from '@fastify/cors'
import swagger from '@fastify/swagger'
import swaggerUi from '@fastify/swagger-ui'
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod'

import { TaskNotFoundError } from './http/errors/task-not-found'
import { createTaskRoute } from './http/routes/create-task'
import { deleteTaskRoute } from './http/routes/delete-task'
import { getTaskRoute } from './http/routes/get-task'
import { listTasksRoute } from './http/routes/list-tasks'
import { patchTaskRoute } from './http/routes/patch-task'
import { updateTaskRoute } from './http/routes/update-task'

export const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(cors)
app.register(swagger, {
  openapi: {
    info: {
      title: 'Tasks API',
      version: '1.0.0',
    },
  },
})
app.register(swaggerUi, { routePrefix: '/docs' })

app.register(createTaskRoute)
app.register(listTasksRoute)
app.register(getTaskRoute)
app.register(updateTaskRoute)
app.register(patchTaskRoute)
app.register(deleteTaskRoute)

app.setErrorHandler((error, _request, reply) => {
  if (error instanceof TaskNotFoundError) {
    return reply.status(404).send({ message: error.message })
  }

  if (typeof error === 'object' && error !== null && 'statusCode' in error && typeof error.statusCode === 'number') {
    const typedError = error as Error & { statusCode: number }
    return reply.status(typedError.statusCode).send({ message: typedError.message })
  }

  return reply.status(500).send({ message: 'Internal server error' })
})

if (process.env.VITEST !== 'true') {
  void app.listen({ port: 3333, host: '0.0.0.0' }).then(() => {
    console.log('Server running at http://localhost:3333')
  })
}
