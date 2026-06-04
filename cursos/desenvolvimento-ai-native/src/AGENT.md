# AGENT.md

## Purpose

`src/` contains application runtime code.
Everything here participates in HTTP request handling, validation, persistence, and app bootstrap.

This project is intentionally small and file-oriented.
Prefer simple modules, direct data flow, and explicit imports over abstraction.

## Runtime Architecture

Execution flow for one request:

1. `src/server.ts` creates and configures Fastify app.
2. Route plugin from `src/http/routes/` is registered.
3. Route schema from `src/http/schemas/` validates request and response.
4. Route handler reads or writes tasks through `src/db/client.ts`.
5. Domain errors from `src/http/errors/` are translated by global error handler.

Example flow for `GET /tasks/:id`:

1. `src/server.ts` registers `getTaskRoute`
2. `src/http/routes/get-task.ts` declares method, URL, schema, and handler
3. `src/http/schemas/tasks.ts` validates `params.id`
4. `src/db/client.ts` loads task list from JSON file
5. route returns task or throws `TaskNotFoundError`
6. `src/server.ts` maps that error to HTTP `404`

## How To Execute Project

- `pnpm dev`: run development server with watch mode
- `pnpm test`: run all route tests
- `pnpm test:watch`: run tests in watch mode
- `pnpm build`: compile runtime code from `src/` into `dist/`
- `pnpm start`: run compiled server

Swagger UI is exposed at `/docs`.

## Folder Responsibilities

- `server.ts`: bootstrap only; register plugins, routes, and error handling
- `db/`: local JSON persistence helpers and JSON storage files
- `http/routes/`: one route module per endpoint behavior
- `http/schemas/`: Zod schemas and inferred types used by routes
- `http/errors/`: domain-specific error classes mapped by server error handler

## Rules For New Runtime Code

- Keep new code in existing folders unless there is a clear new boundary.
- Prefer one file per route behavior.
- Keep route handlers thin; persistence logic belongs in `db/`.
- Keep validation and request/response contracts in `http/schemas/`.
- Throw domain errors instead of returning ad-hoc error objects.
- Avoid adding service layers, repositories, or utilities unless repetition becomes real and harmful.

## Import Guidance

- Runtime files in `src/` currently use relative imports.
- Test files may use `@/` alias for code under `src/`.
- Do not introduce imports from `test/` into runtime code.

## How To Understand Existing Code

When modifying behavior, inspect files in this order:

1. `src/server.ts`
2. matching route file in `src/http/routes/`
3. matching schema in `src/http/schemas/`
4. `src/db/client.ts`
5. matching `*.spec.ts` test

This sequence mirrors request flow and usually reveals intended behavior fastest.

## Change Strategy For AI Agents

- First identify whether change affects bootstrap, route behavior, schema, persistence, or error mapping.
- Make smallest change in narrowest folder.
- If request changes task shape, update schema, persistence expectations, and tests together.
- If request changes endpoint behavior, update route spec first, then implementation.

Example:

- If user asks to add `priority` to tasks:
  1. update `src/http/schemas/tasks.ts`
  2. update `src/db/tasks.json` expectations if needed
  3. update route tests and test factories
  4. only then update route handlers that create or edit tasks
