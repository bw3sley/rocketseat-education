# Tasks API — Design Spec

**Date:** 2026-06-04
**Project:** desenvolvimento-ai-native-copilot-mcp-agentes-tasks-e-skills

---

## Overview

A CRUD tasks management API built with Fastify. Tasks are stored in a local JSON file. Each route is a separate file registered individually in the server. Tests use vitest with a dedicated test JSON file.

---

## Tech Stack

| Layer | Package |
|-------|---------|
| Runtime | fastify |
| CORS | @fastify/cors |
| Validation | zod, fastify-zod-type-provider |
| API docs | @fastify/swagger, @fastify/swagger-ui |
| Dev server | tsx |
| Testing | vitest |
| Language | TypeScript |
| Package manager | pnpm |

---

## Directory Structure

```
src/
  app.ts                        — Fastify app factory (no listen)
  server.ts                     — Entry point, calls app.listen
  db/
    client.ts                   — readTasks / writeTasks helpers
    tasks.json                  — Production data store
    task-test.json              — Test data file (isolated)
  http/
    errors/
      task-not-found.ts         — TaskNotFoundError extends Error
    schemas/
      tasks.ts                  — Zod schemas for validation + Swagger
    routes/
      create-task.ts            — POST /tasks
      create-task.spec.ts
      list-tasks.ts             — GET /tasks
      list-tasks.spec.ts
      get-task.ts               — GET /tasks/:id
      get-task.spec.ts
      update-task.ts            — PUT /tasks/:id
      update-task.spec.ts
      patch-task.ts             — PATCH /tasks/:id
      patch-task.spec.ts
      delete-task.ts            — DELETE /tasks/:id
      delete-task.spec.ts
client.http                     — Route examples
```

---

## Domain Model: Task

| Field | Type | Required | Auto-generated | Notes |
|-------|------|----------|----------------|-------|
| id | string (uuid v4) | — | ✓ on create | |
| title | string | ✓ | — | |
| description | string | ✗ | — | |
| created_at | string (ISO 8601) | — | ✓ on create | |
| completed_at | string (ISO 8601) \| null | ✗ | — | Set via PATCH |

---

## Data Flow

### db/client.ts

Two async functions:

```
readTasks(path?) → Task[]
writeTasks(tasks, path?) → void
```

- Default path resolves to `tasks.json` in the `db/` directory
- Uses `node:fs/promises` (`readFile` / `writeFile`)
- If file is missing or malformed, `readTasks` returns `[]`
- `writeTasks` writes formatted JSON (`null, 2`)

### Route Ownership

Each route handler:
1. Reads the JSON file via `readTasks()`
2. Performs its operation (create, read, update, delete)
3. Writes back via `writeTasks()` if mutated
4. Returns the appropriate HTTP response

No service layer — each route owns its full logic inline. Shared errors thrown as `TaskNotFoundError` and handled by a 404 reply.

---

## API Endpoints

### POST /tasks — `create-task.ts`
- **Body:** `{ title: string, description?: string }`
- **Response:** `201` created task
- **Errors:** `400` on validation failure (missing title)

### GET /tasks — `list-tasks.ts`
- **Response:** `200` array of tasks (may be empty)

### GET /tasks/:id — `get-task.ts`
- **Params:** `id` (uuid)
- **Response:** `200` task object
- **Errors:** `404` if not found

### PUT /tasks/:id — `update-task.ts`
- **Params:** `id` (uuid)
- **Body:** `{ id, title, description, completed_at }` (full replacement)
- **Response:** `200` updated task
- **Errors:** `404` if not found, `400` on validation failure

### PATCH /tasks/:id — `patch-task.ts`
- **Params:** `id` (uuid)
- **Body:** partial fields (any subset of `{ title, description, completed_at }`)
- **Response:** `200` patched task
- **Errors:** `404` if not found
- **Notes:** `completed_at` can be set to an ISO string (complete) or `null` (un-complete)

### DELETE /tasks/:id — `delete-task.ts`
- **Params:** `id` (uuid)
- **Response:** `204` no content
- **Errors:** `404` if not found

---

## app.ts — Application Factory

```ts
import Fastify from 'fastify'
import cors from '@fastify/cors'
import swagger from '@fastify/swagger'
import swaggerUi from '@fastify/swagger-ui'
import { serializerCompiler, validatorCompiler } from 'fastify-zod-type-provider'

import { createTaskRoute } from './http/routes/create-task'
import { listTasksRoute } from './http/routes/list-tasks'
import { getTaskRoute } from './http/routes/get-task'
import { updateTaskRoute } from './http/routes/update-task'
import { patchTaskRoute } from './http/routes/patch-task'
import { deleteTaskRoute } from './http/routes/delete-task'

export async function buildApp() {
  const app = Fastify()

  app.setValidatorCompiler(validatorCompiler)
  app.setSerializerCompiler(serializerCompiler)

  await app.register(cors)
  await app.register(swagger, { ... })
  await app.register(swaggerUi, { routePrefix: '/docs' })

  await app.register(createTaskRoute)
  await app.register(listTasksRoute)
  await app.register(getTaskRoute)
  await app.register(updateTaskRoute)
  await app.register(patchTaskRoute)
  await app.register(deleteTaskRoute)

  return app
}
```

- Registers `@fastify/cors`
- Registers `@fastify/swagger` + `@fastify/swagger-ui` at `/docs`
- Sets `validatorCompiler` / `serializerCompiler` from fastify-zod-type-provider
- Registers each route file individually (no barrel exports, all named imports)
- Each route file uses named exports — no `export default` anywhere in the project
- Does NOT call `listen()` — tests import and inject directly

## server.ts — Entry Point

```ts
import { buildApp } from './app'

const app = await buildApp()
await app.listen({ port: 3333 })
```

---

## Testing

Each route file has a corresponding `.spec.ts` file:

| Test File | Coverage |
|-----------|----------|
| `create-task.spec.ts` | 201 valid body, 400 missing title |
| `list-tasks.spec.ts` | 200 returns array, 200 returns empty array |
| `get-task.spec.ts` | 200 by ID, 404 missing ID |
| `update-task.spec.ts` | 200 full replacement, 404 missing ID |
| `patch-task.spec.ts` | 200 partial update, 200 set completed_at, 200 set completed_at null, 404 missing ID |
| `delete-task.spec.ts` | 204 success, 404 missing ID |

- Uses `src/db/task-test.json` as isolated test data
- Uses Fastify's `app.inject()` (no network port needed)
- Tests seed and clean up the test file via `beforeEach` / `afterEach`

---

## Custom Errors

```
src/http/errors/task-not-found.ts
  TaskNotFoundError extends Error
```

Each route throws `TaskNotFoundError` when a task is not found. The route's `reply` handler catches it and returns `404`.

---

## Packaging

```jsonc
// package.json scripts
{
  "dev": "tsx watch src/server.ts",
  "build": "tsc",
  "test": "vitest run",
  "test:watch": "vitest"
}
```
