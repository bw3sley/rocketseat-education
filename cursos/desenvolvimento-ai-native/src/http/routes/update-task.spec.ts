import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import { resolve } from 'node:path'
import { makeTask } from '../../../test/factories/make-task'
import { writeTasks } from '@/db/client'
import { app as serverApp } from '@/server'

const TEST_DB = resolve(process.cwd(), 'src/db/task-test.json')

beforeEach(async () => {
  process.env.TASKS_DB_PATH = TEST_DB
  await writeTasks([], TEST_DB)
})

afterAll(async () => {
  await serverApp.close()
})

describe('PUT /tasks/:id', () => {
  it('replaces task', async () => {
    const task = makeTask({ title: 'Old', description: 'Old desc' })

    await writeTasks([task], TEST_DB)

    const response = await serverApp.inject({
      method: 'PUT',
      url: `/tasks/${task.id}`,
      payload: {
        id: task.id,
        title: 'New',
        description: 'New desc',
        completed_at: null,
      },
    })

    expect(response.statusCode).toBe(200)
    expect(JSON.parse(response.body).title).toBe('New')
  })

  it('returns 404 when missing', async () => {
    const response = await serverApp.inject({
      method: 'PUT',
      url: '/tasks/00000000-0000-4000-8000-000000099999',
      payload: {
        id: '00000000-0000-4000-8000-000000099999',
        title: 'New',
        description: '',
        completed_at: null,
      },
    })

    expect(response.statusCode).toBe(404)
  })
})
