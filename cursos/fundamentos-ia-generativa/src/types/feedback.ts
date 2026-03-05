import type { feedbacksTable } from '../db/schema'

export type Sentiment = 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE'

export interface Feedback {
  id: string
  content: string
  sentiment: Sentiment
  createdAt: string
}

export type FeedbackRow = typeof feedbacksTable.$inferSelect
