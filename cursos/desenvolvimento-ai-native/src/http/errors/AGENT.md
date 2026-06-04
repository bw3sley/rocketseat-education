# AGENT.md

## Purpose

`src/http/errors/` contains domain errors that route handlers can throw.
These errors are later translated into HTTP responses by global error handler in `src/server.ts`.

## Current Pattern

- One file per error class
- Class extends `Error`
- Optional `statusCode` property for HTTP mapping
- Error message should be useful for API client and test assertions

## How To Create Files Here

- Name files by domain problem, for example `task-not-found.ts`.
- Export one main error class per file.
- Keep constructor small and explicit.

## Rules

- Put only reusable domain errors here.
- Throw these errors from routes when business condition fails.
- Keep transport mapping simple; prefer `statusCode` when route should map directly.
- Do not put validation errors here when Fastify/Zod already handles them.

Example:

```ts
export class TaskNotFoundError extends Error {
  statusCode = 404

  constructor(id: string) {
    super(`Task with id "${id}" not found`)
    this.name = 'TaskNotFoundError'
  }
}
```

Typical usage from route:

```ts
if (!task) {
  throw new TaskNotFoundError(req.params.id)
}
```

## What Not To Do

- Do not add route handlers here.
- Do not add persistence code here.
- Do not create generic catch-all error classes unless multiple features truly need them.
