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

describe('GET /tasks', () => {
  it('returns empty array', async () => {
    const response = await serverApp.inject({ method: 'GET', url: '/tasks' })

    expect(response.statusCode).toBe(200)
    expect(JSON.parse(response.body)).toEqual([])
  })

  it('returns tasks', async () => {
    await writeTasks([makeTask({ title: 'Task 1' })], TEST_DB)

    const response = await serverApp.inject({ method: 'GET', url: '/tasks' })

    expect(response.statusCode).toBe(200)
    expect(JSON.parse(response.body)).toHaveLength(1)
  })
})
