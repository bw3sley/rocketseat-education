import { db as defaultDb } from '../db'
import { feedbacksTable } from '../db/schema'
import type { Feedback, Sentiment } from '../types/feedback'

type DbClient = typeof defaultDb

let db: DbClient = defaultDb

export function setDb(client: DbClient): void {
  db = client
}

const POSITIVE_KEYWORDS = ['ótimo', 'bom', 'excelente', 'incrível', 'perfeito', 'maravilhoso']
const NEGATIVE_KEYWORDS = ['ruim', 'lento', 'erro', 'péssimo', 'horrível', 'terrível']

export function analyzeSentiment(content: string): Sentiment {
  const lower = content.toLowerCase()

  if (POSITIVE_KEYWORDS.some((kw) => lower.includes(kw))) return 'POSITIVE'
  if (NEGATIVE_KEYWORDS.some((kw) => lower.includes(kw))) return 'NEGATIVE'

  return 'NEUTRAL'
}

export function createFeedback(content: string): Feedback {
  const feedback: Feedback = {
    id: crypto.randomUUID(),
    content,
    sentiment: analyzeSentiment(content),
    createdAt: new Date().toISOString(),
  }

  db.insert(feedbacksTable).values({
    id:        feedback.id,
    content:   feedback.content,
    sentiment: feedback.sentiment,
    createdAt: feedback.createdAt,
  }).run()

  return feedback
}

export function getAllFeedbacks(): Feedback[] {
  return db.select().from(feedbacksTable).all() as Feedback[]
}

export function clearFeedbacks(): void {
  db.delete(feedbacksTable).run()
}
