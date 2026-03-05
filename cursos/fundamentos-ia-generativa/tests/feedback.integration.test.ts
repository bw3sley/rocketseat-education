import { describe, it, expect, beforeAll, afterEach } from 'vitest'
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'
import { setDb } from '../src/services/feedback.service'
import { feedbacksTable } from '../src/db/schema'
import { buildApp } from '../src/app'
import * as schema from '../src/db/schema'

let app: Awaited<ReturnType<typeof buildApp>>
let testDb: ReturnType<typeof drizzle<typeof schema>>

beforeAll(async () => {
  const sqlite = new Database(':memory:')
  testDb = drizzle(sqlite, { schema })
  migrate(testDb, { migrationsFolder: './src/db/migrations' })
  setDb(testDb)
  app = await buildApp()
})

afterEach(() => {
  testDb.delete(feedbacksTable).run()
})

describe('POST /feedbacks', () => {
  it('should return 201 and persist the feedback', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/feedbacks',
      payload: { content: 'O serviço é ótimo e rápido!' },
    })

    expect(response.statusCode).toBe(201)
    const body = response.json()
    expect(body).toMatchObject({
      content: 'O serviço é ótimo e rápido!',
      sentiment: 'POSITIVE',
    })
    expect(body.id).toBeDefined()
    expect(body.createdAt).toBeDefined()
  })

  it('should return 400 for content shorter than 10 characters', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/feedbacks',
      payload: { content: 'Curto' },
    })
    expect(response.statusCode).toBe(400)
  })

  it('should return 400 for missing content', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/feedbacks',
      payload: {},
    })
    expect(response.statusCode).toBe(400)
  })

  it('should persist data across multiple requests in the same session', async () => {
    await app.inject({
      method: 'POST',
      url: '/feedbacks',
      payload: { content: 'Primeiro feedback de teste aqui' },
    })
    const response = await app.inject({
      method: 'POST',
      url: '/feedbacks',
      payload: { content: 'Segundo feedback de teste aqui' },
    })

    expect(response.statusCode).toBe(201)
    const rows = testDb.select().from(feedbacksTable).all()
    expect(rows).toHaveLength(2)
  })
})
