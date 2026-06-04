# AGENT.md

## Purpose

`src/http/routes/` contains Fastify route plugins and their route-level specs.
Each runtime route file defines one endpoint behavior.
Each spec file verifies same endpoint through `serverApp.inject(...)`.

## Current Naming Pattern

- Runtime file: `<action>-task.ts` or `<action>-tasks.ts`
- Test file: same name with `.spec.ts`
- Export name: `<action>TaskRoute` or `<action>TasksRoute`

Examples:

- `create-task.ts` exports `createTaskRoute`
- `list-tasks.ts` exports `listTasksRoute`

## Runtime File Pattern

Each route file should:

1. export a `FastifyPluginAsync`
2. optionally define local `...RouteOptions` with `dbPath?: string` when needed for tests
3. call `app.withTypeProvider<ZodTypeProvider>().route(...)`
4. declare HTTP method, URL, schema, and handler in one place
5. delegate storage reads/writes to `src/db/client.ts`
6. throw domain errors when resource state is invalid

Example runtime shape:

```ts
export const getTaskRoute: FastifyPluginAsync<GetTaskRouteOptions> = async (app, options) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: 'GET',
    url: '/tasks/:id',
    schema: {
      params: taskParamsSchema,
      response: {
        200: taskSchema,
      },
    },
    handler: async (req, reply) => {
      const tasks = await readTasks(options.dbPath)
      const task = tasks.find((item) => item.id === req.params.id)

      if (!task) {
        throw new TaskNotFoundError(req.params.id)
      }

      return reply.send(task)
    },
  })
}
```

## Test File Pattern

Each spec should:

1. set `process.env.TASKS_DB_PATH` to test JSON file
2. reset storage in `beforeEach`
3. close shared app in `afterAll`
4. call `serverApp.inject(...)` to simulate real HTTP requests
5. assert status code and response body
6. use `test/factories/make-task.ts` when seeding task records

Example spec shape:

```ts
beforeEach(async () => {
  process.env.TASKS_DB_PATH = TEST_DB
  await writeTasks([], TEST_DB)
})

it('returns task', async () => {
  const task = makeTask({ title: 'My task' })
  await writeTasks([task], TEST_DB)

  const response = await serverApp.inject({
    method: 'GET',
    url: `/tasks/${task.id}`,
  })

  expect(response.statusCode).toBe(200)
  expect(JSON.parse(response.body).title).toBe('My task')
})
```

## Rules For New Routes

- Keep one endpoint behavior per file.
- Keep schemas external in `src/http/schemas/`.
- Do not inline large validation objects in route files.
- Keep handler logic short and readable.
- Preserve file-local options type if tests need alternate DB path.
- Register new route in `src/server.ts`.
- Add matching spec file whenever adding or changing route behavior.

Example naming decisions:

- `archive-task.ts` -> `archiveTaskRoute`
- `archive-task.spec.ts` -> tests `PATCH` or `POST` archive behavior
- If endpoint lists archived tasks, prefer `list-archived-tasks.ts`

## What Not To Do

- Do not move app bootstrap into route files.
- Do not perform raw file I/O directly in handlers.
- Do not duplicate schema definitions across routes.
- Do not skip tests for behavior changes.
