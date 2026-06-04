import { randomUUID } from 'node:crypto'
import type { Task } from '@/http/schemas/tasks'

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
