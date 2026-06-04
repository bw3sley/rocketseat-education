import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import { resolve } from 'node:path'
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

describe('POST /tasks', () => {
  it('creates task', async () => {
    const response = await serverApp.inject({
      method: 'POST',
      url: '/tasks',
      payload: { title: 'My task' },
    })

    expect(response.statusCode).toBe(201)
    expect(JSON.parse(response.body)).toMatchObject({
      title: 'My task',
      description: '',
      completed_at: null,
    })
  })

  it('rejects missing title', async () => {
    const response = await serverApp.inject({
      method: 'POST',
      url: '/tasks',
      payload: {},
    })

    expect(response.statusCode).toBe(400)
  })
})
