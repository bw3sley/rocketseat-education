import { describe, it, expect, beforeAll, beforeEach } from 'vitest'
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'
import {
  analyzeSentiment,
  createFeedback,
  clearFeedbacks,
  setDb,
} from '../src/services/feedback.service'
import * as schema from '../src/db/schema'

beforeAll(() => {
  const sqlite = new Database(':memory:')
  const testDb = drizzle(sqlite, { schema })
  migrate(testDb, { migrationsFolder: './src/db/migrations' })
  setDb(testDb)
})

describe('analyzeSentiment', () => {
  it('should return POSITIVE for text containing "ótimo"', () => {
    expect(analyzeSentiment('O serviço é ótimo!')).toBe('POSITIVE')
  })

  it('should return POSITIVE for text containing "bom"', () => {
    expect(analyzeSentiment('Muito bom o atendimento')).toBe('POSITIVE')
  })

  it('should return POSITIVE for text containing "excelente"', () => {
    expect(analyzeSentiment('Qualidade excelente no produto')).toBe('POSITIVE')
  })

  it('should return POSITIVE with case-insensitive match', () => {
    expect(analyzeSentiment('ÓTIMO serviço!')).toBe('POSITIVE')
  })

  it('should return NEGATIVE for text containing "ruim"', () => {
    expect(analyzeSentiment('O produto é muito ruim')).toBe('NEGATIVE')
  })

  it('should return NEGATIVE for text containing "lento"', () => {
    expect(analyzeSentiment('O sistema está muito lento hoje')).toBe('NEGATIVE')
  })

  it('should return NEGATIVE for text containing "erro"', () => {
    expect(analyzeSentiment('Apareceu um erro na tela')).toBe('NEGATIVE')
  })

  it('should return NEUTRAL for text without sentiment keywords', () => {
    expect(analyzeSentiment('Recebi meu pedido ontem')).toBe('NEUTRAL')
  })

  it('should return NEUTRAL for a generic message', () => {
    expect(analyzeSentiment('Gostaria de saber mais informações sobre o serviço')).toBe('NEUTRAL')
  })
})

describe('createFeedback', () => {
  beforeEach(() => {
    clearFeedbacks()
  })

  it('should return a feedback object with id, content, sentiment and createdAt', () => {
    const feedback = createFeedback('O serviço é ótimo mesmo!')

    expect(feedback).toMatchObject({
      content: 'O serviço é ótimo mesmo!',
      sentiment: 'POSITIVE',
    })
    expect(feedback.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    )
    expect(feedback.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)
  })

  it('should generate a unique id for each feedback', () => {
    const a = createFeedback('Primeiro feedback aqui testando')
    const b = createFeedback('Segundo feedback aqui testando')

    expect(a.id).not.toBe(b.id)
  })

  it('should correctly assign NEGATIVE sentiment', () => {
    const feedback = createFeedback('O sistema está lento e cheio de erro')

    expect(feedback.sentiment).toBe('NEGATIVE')
  })

  it('should correctly assign NEUTRAL sentiment', () => {
    const feedback = createFeedback('Recebi meu pedido na data prevista')

    expect(feedback.sentiment).toBe('NEUTRAL')
  })
})
