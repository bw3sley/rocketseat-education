# AGENT.md

## Purpose

`test/factories/` contains helpers for building valid test data with minimal noise.
Factories should make tests shorter, clearer, and less coupled to full object shape.

## Current Pattern

- One factory file per resource
- Factory accepts partial overrides
- Factory returns complete valid object
- Defaults should be realistic and stable for assertions

Current example:

- `make-task.ts` exports `makeTask(overrides?: Partial<Task>): Task`

## How To Create Files Here

- Name files as `make-<resource>.ts`
- Export one primary builder function named `make<Resource>`
- Use typed `Partial<...>` overrides when full object is returned

## Rules

- Factories should generate valid domain objects by default.
- Override values must be applied last.
- Prefer deterministic defaults for timestamps, names, and nullable fields.
- Use generated IDs only when uniqueness matters more than deterministic assertions.
- Keep factory logic small; avoid hidden side effects.

Example:

```ts
export function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: randomUUID(),
    title: 'Test task',
    description: '',
    created_at: '2024-01-01T00:00:00.000Z',
    completed_at: null,
    ...overrides,
  }
}
```

Example usage:

```ts
const task = makeTask({ title: 'Important task', completed_at: null })
```

## How Tests Should Use Factories

- Use factories when seeding persisted records.
- Override only fields relevant to current test.
- Keep intent in test visible; do not hide important behavior inside factory options.

## What Not To Do

- Do not perform file I/O here.
- Do not create HTTP requests here.
- Do not embed assertion logic here.
- Do not let factory defaults drift from schema requirements.
