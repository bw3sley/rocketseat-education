import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import { resolve } from 'node:path'
import { makeTask } from '../../../test/factories/make-task'
import { readTasks, writeTasks } from '@/db/client'
import { app as serverApp } from '@/server'

const TEST_DB = resolve(process.cwd(), 'src/db/task-test.json')

beforeEach(async () => {
  process.env.TASKS_DB_PATH = TEST_DB
  await writeTasks([], TEST_DB)
})

afterAll(async () => {
  await serverApp.close()
})

describe('DELETE /tasks/:id', () => {
  it('deletes task', async () => {
    const task = makeTask({ title: 'Task' })

    await writeTasks([task], TEST_DB)

    const response = await serverApp.inject({
      method: 'DELETE',
      url: `/tasks/${task.id}`,
    })

    expect(response.statusCode).toBe(204)
    expect(await readTasks(TEST_DB)).toHaveLength(0)
  })

  it('returns 404 when missing', async () => {
    const response = await serverApp.inject({
      method: 'DELETE',
      url: '/tasks/00000000-0000-4000-8000-000000099999',
    })

    expect(response.statusCode).toBe(404)
  })
})
