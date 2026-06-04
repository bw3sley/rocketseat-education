# AGENT.md

## Purpose

`src/db/` contains persistence primitives for task storage.
This project does not use external database.
Persistence is plain JSON file I/O.

## Current Pattern

- `client.ts` exposes small async functions for reading and writing full task array.
- `tasks.json` is default runtime data file.
- `task-test.json` is isolated storage file used by tests.

## How To Create Files Here

- Add code files only when persistence concern is distinct and reusable.
- Prefer extending `client.ts` over adding many tiny modules.
- Add JSON files only when they serve a concrete runtime or test-storage purpose.

## Rules

- Keep functions asynchronous and file-based.
- Accept optional `dbPath` when testability requires storage override.
- Keep path resolution centralized.
- Return parsed domain data, not raw file content.
- Do not place HTTP logic here.
- Do not import Fastify types here.

Example helper shape:

```ts
export async function readTasks(dbPath?: string): Promise<Task[]> {
  try {
    const data = await readFile(getDbPath(dbPath), 'utf8')
    return JSON.parse(data) as Task[]
  } catch {
    return []
  }
}
```

This folder should expose storage-oriented functions like `readTasks` and `writeTasks`, not route handlers like `listTasksRoute`.

## Change Guidance

- If task storage format changes, update both reader/writer behavior and test fixtures.
- If a new entity is added later, keep storage API explicit and easy to mock through file replacement.
- Prefer simple whole-file read/write unless scale requirements clearly change.

## What Not To Do

- Do not add ORM-style abstractions.
- Do not move schema validation here.
- Do not silently mutate unrelated data fields during writes.
