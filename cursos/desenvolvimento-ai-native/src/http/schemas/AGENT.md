# AGENT.md

## Purpose

`src/http/schemas/` contains Zod schemas and inferred TypeScript types used by routes.
This folder is source of truth for request params, request bodies, response bodies, and domain object shape.

## Current Pattern

- Define base entity schema first
- Export inferred type with `z.infer`
- Define request-specific schemas after base entity schema
- Export inferred request types when useful

## How To Create Files Here

- Group schemas by resource, not by HTTP method.
- Keep related entity, params, create, update, and patch schemas in same file when scope is small.
- Use descriptive names like `taskSchema`, `createTaskBodySchema`, `taskParamsSchema`.

## Rules

- Keep schemas declarative and centralized.
- Reuse entity schema instead of duplicating field definitions.
- Prefer explicit response schemas in routes.
- Keep field naming aligned with persisted JSON shape.
- Export types only from schema definitions, not hand-written duplicates.

Example schema organization:

```ts
export const taskSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1),
  description: z.string(),
  created_at: z.string().datetime(),
  completed_at: z.string().datetime().nullable(),
})

export type Task = z.infer<typeof taskSchema>

export const taskParamsSchema = z.object({
  id: z.string().uuid(),
})
```

Example route usage:

```ts
schema: {
  params: taskParamsSchema,
  response: {
    200: taskSchema,
  },
}
```

## Change Guidance

- If task shape changes, update base schema first.
- Then review route request/response schemas.
- Then review factories, tests, and stored JSON examples.

## What Not To Do

- Do not put handler logic here.
- Do not put Fastify route registration here.
- Do not create separate type-only definitions that drift from Zod schema.
