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

describe('PATCH /tasks/:id', () => {
  it('updates title', async () => {
    const task = makeTask({ title: 'Old', description: 'Desc' })

    await writeTasks([task], TEST_DB)

    const response = await serverApp.inject({
      method: 'PATCH',
      url: `/tasks/${task.id}`,
      payload: { title: 'Updated' },
    })

    expect(response.statusCode).toBe(200)
    const body = JSON.parse(response.body)
    expect(body.title).toBe('Updated')
    expect(body.description).toBe('Desc')
  })

  it('sets completed_at', async () => {
    const task = makeTask({ title: 'Task' })

    await writeTasks([task], TEST_DB)

    const response = await serverApp.inject({
      method: 'PATCH',
      url: `/tasks/${task.id}`,
      payload: { completed_at: '2024-06-01T12:00:00.000Z' },
    })

    expect(response.statusCode).toBe(200)
    expect(JSON.parse(response.body).completed_at).toBe('2024-06-01T12:00:00.000Z')
  })

  it('clears completed_at', async () => {
    const task = makeTask({
      title: 'Task',
      completed_at: '2024-06-01T12:00:00.000Z',
    })

    await writeTasks([task], TEST_DB)

    const response = await serverApp.inject({
      method: 'PATCH',
      url: `/tasks/${task.id}`,
      payload: { completed_at: null },
    })

    expect(response.statusCode).toBe(200)
    expect(JSON.parse(response.body).completed_at).toBeNull()
  })

  it('returns 404 when missing', async () => {
    const response = await serverApp.inject({
      method: 'PATCH',
      url: '/tasks/00000000-0000-4000-8000-000000099999',
      payload: { title: 'Nope' },
    })

    expect(response.statusCode).toBe(404)
  })
})
