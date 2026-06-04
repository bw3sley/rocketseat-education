# Tasks API Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a CRUD tasks management API using Fastify with JSON file storage, Zod validation, Swagger docs, and vitest tests.

**Architecture:** Layered approach — each route is a standalone file (named export) registered individually in `app.ts`. JSON I/O is handled by a shared `db/client.ts` helper. Tests use a separate `task-test.json` file and Fastify's `app.inject()`.

**Tech Stack:** fastify, zod, fastify-zod-type-provider, @fastify/cors, @fastify/swagger, @fastify/swagger-ui, vitest, tsx, TypeScript, pnpm

---

## File Structure

```
src/
  app.ts                          — Fastify factory (named export buildApp)
  server.ts                       — entry point, calls app.listen
  db/
    client.ts                     — readTasks / writeTasks helpers
    tasks.json                    — data store (starts as [])
    task-test.json                — test data file (starts as [])
  http/
    errors/
      task-not-found.ts           — TaskNotFoundError extends Error
    schemas/
      tasks.ts                    — Zod schemas (createTaskBody, updateTaskBody, patchTaskBody, taskParams, taskResponse)
    routes/
      create-task.ts / .spec.ts   — POST /tasks
      list-tasks.ts / .spec.ts    — GET /tasks
      get-task.ts / .spec.ts      — GET /tasks/:id
      update-task.ts / .spec.ts   — PUT /tasks/:id
      patch-task.ts / .spec.ts    — PATCH /tasks/:id
      delete-task.ts / .spec.ts   — DELETE /tasks/:id
client.http                       — route examples
tsconfig.json                     — TypeScript config
vitest.config.ts                  — Vitest config
```

---

## Chunk 1: Project Scaffolding

**Files:**
- Modify: `package.json`
- Create: `tsconfig.json`
- Create: `vitest.config.ts`
- Create: `src/db/tasks.json`
- Create: `src/db/task-test.json`

- [ ] **Step 1: Install dependencies**

Run:
```powershell
pnpm add fastify @fastify/cors @fastify/swagger @fastify/swagger-ui zod fastify-zod-type-provider
pnpm add -D typescript @types/node tsx vitest
```

- [ ] **Step 2: Update package.json scripts**

Edit `package.json` scripts:
```json
{
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

- [ ] **Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "esModuleInterop": true,
    "strict": true,
    "skipLibCheck": true,
    "outDir": "dist",
    "rootDir": "src",
    "declaration": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "noEmit": true
  },
  "include": ["src"]
}
```

- [ ] **Step 4: Create vitest.config.ts**

```ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
  },
})
```

- [ ] **Step 5: Create empty JSON files**

```powershell
@'[]'@ | Out-File -Encoding utf8 src/db/tasks.json
@'[]'@ | Out-File -Encoding utf8 src/db/task-test.json
```

- [ ] **Step 6: Commit**

```powershell
git add package.json tsconfig.json vitest.config.ts src/db/tasks.json src/db/task-test.json
git commit -m "chore: scaffold project with fastify, vitest, typescript"
```

---

## Chunk 2: Base Layer — DB Client, Error, Schemas

**Files:**
- Create: `src/db/client.ts`
- Create: `src/http/errors/task-not-found.ts`
- Create: `src/http/schemas/tasks.ts`

- [ ] **Step 1: Create src/db/client.ts**

```ts
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { Task } from '../http/schemas/tasks'

const DEFAULT_DB_PATH = resolve(import.meta.dirname, 'tasks.json')

export async function readTasks(dbPath?: string): Promise<Task[]> {
  try {
    const data = await readFile(dbPath ?? DEFAULT_DB_PATH, 'utf-8')
    return JSON.parse(data) as Task[]
  } catch {
    return []
  }
}

export async function writeTasks(tasks: Task[], dbPath?: string): Promise<void> {
  const data = JSON.stringify(tasks, null, 2)
  await writeFile(dbPath ?? DEFAULT_DB_PATH, data, 'utf-8')
}
```

- [ ] **Step 2: Create src/http/errors/task-not-found.ts**

```ts
export class TaskNotFoundError extends Error {
  constructor(id: string) {
    super(`Task with id "${id}" not found`)
    this.name = 'TaskNotFoundError'
  }
}
```

- [ ] **Step 3: Create src/http/schemas/tasks.ts**

```ts
import { z } from 'zod'

export const taskSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  description: z.string().optional().default(''),
  created_at: z.string().datetime(),
  completed_at: z.string().datetime().nullable().default(null),
})

export type Task = z.infer<typeof taskSchema>

export const createTaskBodySchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
})

export type CreateTaskBody = z.infer<typeof createTaskBodySchema>

export const updateTaskBodySchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  description: z.string(),
  completed_at: z.string().datetime().nullable(),
})

export type UpdateTaskBody = z.infer<typeof updateTaskBodySchema>

export const patchTaskBodySchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  completed_at: z.string().datetime().nullable().optional(),
})

export type PatchTaskBody = z.infer<typeof patchTaskBodySchema>

export const taskParamsSchema = z.object({
  id: z.string().uuid(),
})

export type TaskParams = z.infer<typeof taskParamsSchema>
```

- [ ] **Step 4: Commit**

```powershell
git add src/db/client.ts src/http/errors/task-not-found.ts src/http/schemas/tasks.ts
git commit -m "feat: add db client, task-not-found error, and zod schemas"
```

---

## Chunk 3: App Factory and Server Entry Point

**Files:**
- Create: `src/app.ts`
- Create: `src/server.ts`

- [ ] **Step 1: Create src/app.ts**

```ts
import Fastify from 'fastify'
import cors from '@fastify/cors'
import swagger from '@fastify/swagger'
import swaggerUi from '@fastify/swagger-ui'
import { serializerCompiler, validatorCompiler } from 'fastify-zod-type-provider'

export async function buildApp() {
  const app = Fastify()

  app.setValidatorCompiler(validatorCompiler)
  app.setSerializerCompiler(serializerCompiler)

  await app.register(cors)
  await app.register(swagger, {
    openapi: {
      info: { title: 'Tasks API', version: '1.0.0' },
    },
  })
  await app.register(swaggerUi, { routePrefix: '/docs' })

  return app
}
```

- [ ] **Step 2: Create src/server.ts**

```ts
import { buildApp } from './app'

async function main() {
  const app = await buildApp()
  await app.listen({ port: 3333 })
  console.log('Server running at http://localhost:3333')
}

main()
```

- [ ] **Step 3: Commit**

```powershell
git add src/app.ts src/server.ts
git commit -m "feat: add app factory and server entry point"
```

---

## Chunk 4: Create Task Route

**Files:**
- Create: `src/http/routes/create-task.ts`
- Create: `src/http/routes/create-task.spec.ts`
- Modify: `src/app.ts`

- [ ] **Step 1: Write the failing test (create-task.spec.ts)**

```ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { buildApp } from '../../app'
import type { FastifyInstance } from 'fastify'
import { resolve } from 'node:path'
import { readTasks, writeTasks } from '../../db/client'

const TEST_DB = resolve(import.meta.dirname, '../../db/task-test.json')

let app: FastifyInstance

beforeEach(async () => {
  await writeTasks([], TEST_DB)
  app = await buildApp()
})

afterEach(async () => {
  await app.close()
})

describe('POST /tasks', () => {
  it('should create a task and return 201', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/tasks',
      payload: { title: 'My task' },
    })

    expect(res.statusCode).toBe(201)
    const body = JSON.parse(res.body)
    expect(body.title).toBe('My task')
    expect(body.description).toBe('')
    expect(body.id).toBeDefined()
    expect(body.created_at).toBeDefined()
    expect(body.completed_at).toBeNull()
  })

  it('should return 400 when title is missing', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/tasks',
      payload: {},
    })

    expect(res.statusCode).toBe(400)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test`
Expected: Fails with "route not found"

- [ ] **Step 3: Create the route (create-task.ts)**

```ts
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-zod-type-provider'
import { randomUUID } from 'node:crypto'
import { resolve } from 'node:path'
import { readTasks, writeTasks } from '../../db/client'
import { createTaskBodySchema } from '../schemas/tasks'

const DB_PATH = resolve(import.meta.dirname, '../../db/tasks.json')

export async function createTaskRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'POST',
    url: '/tasks',
    schema: { body: createTaskBodySchema },
    handler: async (req, reply) => {
      const tasks = await readTasks(DB_PATH)
      const task = {
        id: randomUUID(),
        title: req.body.title,
        description: req.body.description ?? '',
        created_at: new Date().toISOString(),
        completed_at: null,
      }
      tasks.push(task)
      await writeTasks(tasks, DB_PATH)
      return reply.status(201).send(task)
    },
  })
}
```

- [ ] **Step 4: Register route in app.ts**

Add import and register in `buildApp()`:
```ts
import { createTaskRoute } from './http/routes/create-task'
// ...
await app.register(createTaskRoute)
```

- [ ] **Step 5: Run test to verify it passes**

Run: `pnpm test`
Expected: PASS

- [ ] **Step 6: Commit**

```powershell
git add src/http/routes/create-task.ts src/http/routes/create-task.spec.ts src/app.ts
git commit -m "feat: add POST /tasks route"
```

---

## Chunk 5: List Tasks Route

**Files:**
- Create: `src/http/routes/list-tasks.ts`
- Create: `src/http/routes/list-tasks.spec.ts`
- Modify: `src/app.ts`

- [ ] **Step 1: Write the failing test (list-tasks.spec.ts)**

```ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { buildApp } from '../../app'
import type { FastifyInstance } from 'fastify'
import { resolve } from 'node:path'
import { readTasks, writeTasks } from '../../db/client'

const TEST_DB = resolve(import.meta.dirname, '../../db/task-test.json')

let app: FastifyInstance

beforeEach(async () => {
  await writeTasks([], TEST_DB)
  app = await buildApp()
})

afterEach(async () => {
  await app.close()
})

describe('GET /tasks', () => {
  it('should return an empty array when no tasks exist', async () => {
    const res = await app.inject({ method: 'GET', url: '/tasks' })
    expect(res.statusCode).toBe(200)
    expect(JSON.parse(res.body)).toEqual([])
  })

  it('should return all tasks', async () => {
    await writeTasks([
      {
        id: '00000000-0000-0000-0000-000000000001',
        title: 'Task 1',
        description: '',
        created_at: new Date().toISOString(),
        completed_at: null,
      },
    ], TEST_DB)

    const res = await app.inject({ method: 'GET', url: '/tasks' })
    expect(res.statusCode).toBe(200)
    const body = JSON.parse(res.body)
    expect(body).toHaveLength(1)
    expect(body[0].title).toBe('Task 1')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test`
Expected: Fails with "route not found"

- [ ] **Step 3: Create the route (list-tasks.ts)**

```ts
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-zod-type-provider'
import { resolve } from 'node:path'
import { readTasks } from '../../db/client'

const DB_PATH = resolve(import.meta.dirname, '../../db/tasks.json')

export async function listTasksRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'GET',
    url: '/tasks',
    handler: async (_req, reply) => {
      const tasks = await readTasks(DB_PATH)
      return reply.send(tasks)
    },
  })
}
```

- [ ] **Step 4: Register route in app.ts**

```ts
import { listTasksRoute } from './http/routes/list-tasks'
// ...
await app.register(listTasksRoute)
```

- [ ] **Step 5: Run test to verify it passes**

Run: `pnpm test`
Expected: PASS

- [ ] **Step 6: Commit**

```powershell
git add src/http/routes/list-tasks.ts src/http/routes/list-tasks.spec.ts src/app.ts
git commit -m "feat: add GET /tasks route"
```

---

## Chunk 6: Get Task By ID Route

**Files:**
- Create: `src/http/routes/get-task.ts`
- Create: `src/http/routes/get-task.spec.ts`
- Modify: `src/app.ts`

- [ ] **Step 1: Write the failing test (get-task.spec.ts)**

```ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { buildApp } from '../../app'
import type { FastifyInstance } from 'fastify'
import { resolve } from 'node:path'
import { writeTasks } from '../../db/client'

const TEST_DB = resolve(import.meta.dirname, '../../db/task-test.json')

let app: FastifyInstance

beforeEach(async () => {
  await writeTasks([], TEST_DB)
  app = await buildApp()
})

afterEach(async () => {
  await app.close()
})

describe('GET /tasks/:id', () => {
  it('should return a task by id', async () => {
    await writeTasks([
      {
        id: '00000000-0000-0000-0000-000000000001',
        title: 'My task',
        description: '',
        created_at: new Date().toISOString(),
        completed_at: null,
      },
    ], TEST_DB)

    const res = await app.inject({
      method: 'GET',
      url: '/tasks/00000000-0000-0000-0000-000000000001',
    })
    expect(res.statusCode).toBe(200)
    expect(JSON.parse(res.body).title).toBe('My task')
  })

  it('should return 404 when task does not exist', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/tasks/00000000-0000-0000-0000-000000099999',
    })
    expect(res.statusCode).toBe(404)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test`
Expected: Fails with "route not found"

- [ ] **Step 3: Create the route (get-task.ts)**

```ts
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-zod-type-provider'
import { resolve } from 'node:path'
import { readTasks } from '../../db/client'
import { taskParamsSchema } from '../schemas/tasks'
import { TaskNotFoundError } from '../errors/task-not-found'

const DB_PATH = resolve(import.meta.dirname, '../../db/tasks.json')

export async function getTaskRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'GET',
    url: '/tasks/:id',
    schema: { params: taskParamsSchema },
    handler: async (req, reply) => {
      const tasks = await readTasks(DB_PATH)
      const task = tasks.find(t => t.id === req.params.id)
      if (!task) throw new TaskNotFoundError(req.params.id)
      return reply.send(task)
    },
  })
}
```

- [ ] **Step 4: Register route in app.ts and add global error handler**


```ts
import { getTaskRoute } from './http/routes/get-task'
```
```ts
import { TaskNotFoundError } from './http/errors/task-not-found'

// After all route registrations:
app.setErrorHandler((error, _request, reply) => {
  if (error instanceof TaskNotFoundError) {
    return reply.status(404).send({ message: error.message })
  }
  return reply.status(500).send({ message: 'Internal server error' })
})
```

- [ ] **Step 5: Run test to verify it passes**

Run: `pnpm test`
Expected: PASS

- [ ] **Step 6: Commit**

```powershell
git add src/http/routes/get-task.ts src/http/routes/get-task.spec.ts src/app.ts
git commit -m "feat: add GET /tasks/:id route"
```

---

## Chunk 7: Update Task Route

**Files:**
- Create: `src/http/routes/update-task.ts`
- Create: `src/http/routes/update-task.spec.ts`
- Modify: `src/app.ts`

- [ ] **Step 1: Write the failing test (update-task.spec.ts)**

```ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { buildApp } from '../../app'
import type { FastifyInstance } from 'fastify'
import { resolve } from 'node:path'
import { writeTasks } from '../../db/client'

const TEST_DB = resolve(import.meta.dirname, '../../db/task-test.json')

let app: FastifyInstance

beforeEach(async () => {
  await writeTasks([], TEST_DB)
  app = await buildApp()
})

afterEach(async () => {
  await app.close()
})

describe('PUT /tasks/:id', () => {
  it('should fully replace a task and return 200', async () => {
    await writeTasks([
      {
        id: '00000000-0000-0000-0000-000000000001',
        title: 'Old',
        description: 'Old desc',
        created_at: '2024-01-01T00:00:00.000Z',
        completed_at: null,
      },
    ], TEST_DB)

    const res = await app.inject({
      method: 'PUT',
      url: '/tasks/00000000-0000-0000-0000-000000000001',
      payload: {
        id: '00000000-0000-0000-0000-000000000001',
        title: 'New',
        description: 'New desc',
        completed_at: null,
      },
    })
    expect(res.statusCode).toBe(200)
    expect(JSON.parse(res.body).title).toBe('New')
  })

  it('should return 404 when task does not exist', async () => {
    const res = await app.inject({
      method: 'PUT',
      url: '/tasks/00000000-0000-0000-0000-000000099999',
      payload: {
        id: '00000000-0000-0000-0000-000000099999',
        title: 'New',
        description: '',
        completed_at: null,
      },
    })
    expect(res.statusCode).toBe(404)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test`
Expected: Fails with "route not found"

- [ ] **Step 3: Create the route (update-task.ts)**

```ts
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-zod-type-provider'
import { resolve } from 'node:path'
import { readTasks, writeTasks } from '../../db/client'
import { updateTaskBodySchema, taskParamsSchema } from '../schemas/tasks'
import { TaskNotFoundError } from '../errors/task-not-found'

const DB_PATH = resolve(import.meta.dirname, '../../db/tasks.json')

export async function updateTaskRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'PUT',
    url: '/tasks/:id',
    schema: { params: taskParamsSchema, body: updateTaskBodySchema },
    handler: async (req, reply) => {
      const tasks = await readTasks(DB_PATH)
      const index = tasks.findIndex(t => t.id === req.params.id)
      if (index === -1) throw new TaskNotFoundError(req.params.id)

      const updated = {
        ...req.body,
        created_at: tasks[index].created_at,
      }
      tasks[index] = updated
      await writeTasks(tasks, DB_PATH)
      return reply.send(updated)
    },
  })
}
```

- [ ] **Step 4: Register route in app.ts**

```ts
import { updateTaskRoute } from './http/routes/update-task'
// ...
await app.register(updateTaskRoute)
```

- [ ] **Step 5: Run test to verify it passes**

Run: `pnpm test`
Expected: PASS

- [ ] **Step 6: Commit**

```powershell
git add src/http/routes/update-task.ts src/http/routes/update-task.spec.ts src/app.ts
git commit -m "feat: add PUT /tasks/:id route"
```

---

## Chunk 8: Patch Task Route

**Files:**
- Create: `src/http/routes/patch-task.ts`
- Create: `src/http/routes/patch-task.spec.ts`
- Modify: `src/app.ts`

- [ ] **Step 1: Write the failing test (patch-task.spec.ts)**

```ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { buildApp } from '../../app'
import type { FastifyInstance } from 'fastify'
import { resolve } from 'node:path'
import { writeTasks } from '../../db/client'

const TEST_DB = resolve(import.meta.dirname, '../../db/task-test.json')

let app: FastifyInstance

beforeEach(async () => {
  await writeTasks([], TEST_DB)
  app = await buildApp()
})

afterEach(async () => {
  await app.close()
})

describe('PATCH /tasks/:id', () => {
  it('should partially update a task title', async () => {
    await writeTasks([
      {
        id: '00000000-0000-0000-0000-000000000001',
        title: 'Old',
        description: 'Desc',
        created_at: '2024-01-01T00:00:00.000Z',
        completed_at: null,
      },
    ], TEST_DB)

    const res = await app.inject({
      method: 'PATCH',
      url: '/tasks/00000000-0000-0000-0000-000000000001',
      payload: { title: 'Updated' },
    })
    expect(res.statusCode).toBe(200)
    expect(JSON.parse(res.body).title).toBe('Updated')
    expect(JSON.parse(res.body).description).toBe('Desc')
  })

  it('should set completed_at when completing a task', async () => {
    await writeTasks([
      {
        id: '00000000-0000-0000-0000-000000000001',
        title: 'Task',
        description: '',
        created_at: '2024-01-01T00:00:00.000Z',
        completed_at: null,
      },
    ], TEST_DB)

    const res = await app.inject({
      method: 'PATCH',
      url: '/tasks/00000000-0000-0000-0000-000000000001',
      payload: { completed_at: '2024-06-01T12:00:00.000Z' },
    })
    expect(res.statusCode).toBe(200)
    expect(JSON.parse(res.body).completed_at).toBe('2024-06-01T12:00:00.000Z')
  })

  it('should set completed_at to null when un-completing a task', async () => {
    await writeTasks([
      {
        id: '00000000-0000-0000-0000-000000000001',
        title: 'Task',
        description: '',
        created_at: '2024-01-01T00:00:00.000Z',
        completed_at: '2024-06-01T12:00:00.000Z',
      },
    ], TEST_DB)

    const res = await app.inject({
      method: 'PATCH',
      url: '/tasks/00000000-0000-0000-0000-000000000001',
      payload: { completed_at: null },
    })
    expect(res.statusCode).toBe(200)
    expect(JSON.parse(res.body).completed_at).toBeNull()
  })

  it('should return 404 when task does not exist', async () => {
    const res = await app.inject({
      method: 'PATCH',
      url: '/tasks/00000000-0000-0000-0000-000000099999',
      payload: { title: 'Nope' },
    })
    expect(res.statusCode).toBe(404)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test`
Expected: Fails with "route not found"

- [ ] **Step 3: Create the route (patch-task.ts)**

```ts
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-zod-type-provider'
import { resolve } from 'node:path'
import { readTasks, writeTasks } from '../../db/client'
import { patchTaskBodySchema, taskParamsSchema } from '../schemas/tasks'
import { TaskNotFoundError } from '../errors/task-not-found'

const DB_PATH = resolve(import.meta.dirname, '../../db/tasks.json')

export async function patchTaskRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'PATCH',
    url: '/tasks/:id',
    schema: { params: taskParamsSchema, body: patchTaskBodySchema },
    handler: async (req, reply) => {
      const tasks = await readTasks(DB_PATH)
      const index = tasks.findIndex(t => t.id === req.params.id)
      if (index === -1) throw new TaskNotFoundError(req.params.id)

      tasks[index] = { ...tasks[index], ...req.body }
      await writeTasks(tasks, DB_PATH)
      return reply.send(tasks[index])
    },
  })
}
```

- [ ] **Step 4: Register route in app.ts**

```ts
import { patchTaskRoute } from './http/routes/patch-task'
// ...
await app.register(patchTaskRoute)
```

- [ ] **Step 5: Run test to verify it passes**

Run: `pnpm test`
Expected: PASS

- [ ] **Step 6: Commit**

```powershell
git add src/http/routes/patch-task.ts src/http/routes/patch-task.spec.ts src/app.ts
git commit -m "feat: add PATCH /tasks/:id route"
```

---

## Chunk 9: Delete Task Route

**Files:**
- Create: `src/http/routes/delete-task.ts`
- Create: `src/http/routes/delete-task.spec.ts`
- Modify: `src/app.ts`

- [ ] **Step 1: Write the failing test (delete-task.spec.ts)**

```ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { buildApp } from '../../app'
import type { FastifyInstance } from 'fastify'
import { resolve } from 'node:path'
import { writeTasks, readTasks } from '../../db/client'

const TEST_DB = resolve(import.meta.dirname, '../../db/task-test.json')

let app: FastifyInstance

beforeEach(async () => {
  await writeTasks([], TEST_DB)
  app = await buildApp()
})

afterEach(async () => {
  await app.close()
})

describe('DELETE /tasks/:id', () => {
  it('should delete a task and return 204', async () => {
    await writeTasks([
      {
        id: '00000000-0000-0000-0000-000000000001',
        title: 'Task',
        description: '',
        created_at: '2024-01-01T00:00:00.000Z',
        completed_at: null,
      },
    ], TEST_DB)

    const res = await app.inject({
      method: 'DELETE',
      url: '/tasks/00000000-0000-0000-0000-000000000001',
    })
    expect(res.statusCode).toBe(204)

    const tasks = await readTasks(TEST_DB)
    expect(tasks).toHaveLength(0)
  })

  it('should return 404 when task does not exist', async () => {
    const res = await app.inject({
      method: 'DELETE',
      url: '/tasks/00000000-0000-0000-0000-000000099999',
    })
    expect(res.statusCode).toBe(404)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test`
Expected: Fails with "route not found"

- [ ] **Step 3: Create the route (delete-task.ts)**

```ts
import type { FastifyInstance } from 'fastify'
import type { ZodTypeProvider } from 'fastify-zod-type-provider'
import { resolve } from 'node:path'
import { readTasks, writeTasks } from '../../db/client'
import { taskParamsSchema } from '../schemas/tasks'
import { TaskNotFoundError } from '../errors/task-not-found'

const DB_PATH = resolve(import.meta.dirname, '../../db/tasks.json')

export async function deleteTaskRoute(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'DELETE',
    url: '/tasks/:id',
    schema: { params: taskParamsSchema },
    handler: async (req, reply) => {
      const tasks = await readTasks(DB_PATH)
      const index = tasks.findIndex(t => t.id === req.params.id)
      if (index === -1) throw new TaskNotFoundError(req.params.id)

      tasks.splice(index, 1)
      await writeTasks(tasks, DB_PATH)
      return reply.status(204).send()
    },
  })
}
```

- [ ] **Step 4: Register route in app.ts**

```ts
import { deleteTaskRoute } from './http/routes/delete-task'
// ...
await app.register(deleteTaskRoute)
```

- [ ] **Step 5: Run test to verify it passes**

Run: `pnpm test`
Expected: PASS

- [ ] **Step 6: Commit**

```powershell
git add src/http/routes/delete-task.ts src/http/routes/delete-task.spec.ts src/app.ts
git commit -m "feat: add DELETE /tasks/:id route"
```

---

## Chunk 10: Client Examples

**Files:**
- Modify: `client.http`

- [ ] **Step 1: Write client.http examples**

```http
### Create a task
POST http://localhost:3333/tasks
Content-Type: application/json

{
  "title": "My first task",
  "description": "This is a test task"
}

### List all tasks
GET http://localhost:3333/tasks

### Get task by ID
GET http://localhost:3333/tasks/REPLACE-WITH-UUID

### Update task (full replacement)
PUT http://localhost:3333/tasks/REPLACE-WITH-UUID
Content-Type: application/json

{
  "id": "REPLACE-WITH-UUID",
  "title": "Updated title",
  "description": "Updated description",
  "completed_at": null
}

### Patch task (partial update)
PATCH http://localhost:3333/tasks/REPLACE-WITH-UUID
Content-Type: application/json

{
  "title": "Partially updated title"
}

### Complete a task
PATCH http://localhost:3333/tasks/REPLACE-WITH-UUID
Content-Type: application/json

{
  "completed_at": "2026-06-04T12:00:00.000Z"
}

### Un-complete a task
PATCH http://localhost:3333/tasks/REPLACE-WITH-UUID
Content-Type: application/json

{
  "completed_at": null
}

### Delete a task
DELETE http://localhost:3333/tasks/REPLACE-WITH-UUID
```

- [ ] **Step 2: Commit**

```powershell
git add client.http
git commit -m "docs: add client.http route examples"
```

---

## Chunk 11: Final Verification

- [ ] **Step 1: Run all tests**

Run: `pnpm test`
Expected: All tests PASS

- [ ] **Step 2: Run TypeScript check**

Run: `pnpm build` or `npx tsc --noEmit`
Expected: No type errors

- [ ] **Step 3: Commit any final fixes**

```powershell
git add -A
git commit -m "chore: final adjustments after verification"
```
