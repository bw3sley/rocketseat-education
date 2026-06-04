# AGENT.md

## Overview

This project is a simple task management API built with Fastify and TypeScript.
It exposes CRUD endpoints for `tasks`, validates HTTP input/output with Zod, and persists data in local JSON files instead of an external database.

## Stack

- Runtime: Node.js
- Language: TypeScript (`strict` mode, CommonJS output)
- HTTP server: Fastify
- Validation and typed schemas: `zod`
- Fastify schema integration: `fastify-type-provider-zod`
- API docs: `@fastify/swagger` and `@fastify/swagger-ui`
- CORS: `@fastify/cors`
- Dev runner: `tsx`
- Tests: Vitest
- Path alias: `@/*` -> `src/*`
- Package manager: pnpm

## Scripts

- `pnpm dev`: run server in watch mode from `src/server.ts`
- `pnpm build`: compile TypeScript into `dist/`
- `pnpm start`: run compiled server from `dist/server.js`
- `pnpm test`: run test suite once with Vitest
- `pnpm test:watch`: run Vitest in watch mode

## Project Structure

```text
AGENT.md                    # root project guide
src/
  AGENT.md                  # source-level guide
  server.ts                 # Fastify app bootstrap and process listener
  db/
    AGENT.md                # persistence guide
    client.ts               # JSON file read/write helpers
    tasks.json              # default local data store
    task-test.json          # test data file
  http/
    errors/
      AGENT.md              # error mapping guide
      task-not-found.ts     # domain error mapped to HTTP 404
    routes/
      AGENT.md              # route conventions
      create-task.ts
      list-tasks.ts
      get-task.ts
      update-task.ts
      patch-task.ts
      delete-task.ts
      *.spec.ts             # route-level Vitest specs
    schemas/
      AGENT.md              # schema conventions
      tasks.ts              # Zod schemas and TS types for tasks
test/
  factories/
    AGENT.md                # test helper guide
    make-task.ts            # task factory for specs
dist/                       # TypeScript build output
docs/
  superpowers/
    plans/                  # planning artifacts
    specs/                  # design/spec artifacts
client.http                 # manual HTTP requests for local testing
opencode.json               # local OpenCode config
vitest.config.ts            # Vitest config and alias
tsconfig.json               # base TypeScript config
tsconfig.build.json         # build-only TypeScript config
```

## API Shape

- `POST /tasks`
- `GET /tasks`
- `GET /tasks/:id`
- `PUT /tasks/:id`
- `PATCH /tasks/:id`
- `DELETE /tasks/:id`
- `GET /docs` for Swagger UI

Task entity shape:

- `id: string` (UUID)
- `title: string`
- `description: string`
- `created_at: string` (ISO datetime)
- `completed_at: string | null` (ISO datetime)

## Architecture Notes

- `src/server.ts` creates single Fastify app, registers plugins, mounts route modules, and starts listener unless `process.env.VITEST === 'true'`.
- Route files use `app.withTypeProvider<ZodTypeProvider>().route(...)` so schemas drive runtime validation and TypeScript inference.
- Persistence is file-based. `src/db/client.ts` reads and writes whole task array to JSON file.
- Database path can be overridden with `TASKS_DB_PATH`. Default path is `src/db/tasks.json`.
- `TaskNotFoundError` is converted into `404` by global error handler.
- Tests use `app.inject(...)` against shared Fastify instance and isolated JSON fixture file.
- `tsconfig.build.json` excludes `*.spec.ts` from build output.

## Practical Guidance

- Prefer keeping new HTTP schemas in `src/http/schemas/`.
- Keep route handlers small and colocated in `src/http/routes/`.
- Use `@/` imports for internal source modules when helpful.
- If behavior changes affect persisted task shape, update both schemas and JSON-backed flow.
- Do not treat this as relational DB app; storage is plain file I/O.
