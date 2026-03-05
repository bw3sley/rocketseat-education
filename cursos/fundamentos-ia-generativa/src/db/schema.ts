import { sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const feedbacksTable = sqliteTable('feedbacks', {
  id:        text('id').primaryKey(),
  content:   text('content').notNull(),
  sentiment: text('sentiment', { enum: ['POSITIVE', 'NEUTRAL', 'NEGATIVE'] }).notNull(),
  createdAt: text('created_at').notNull(),
})
