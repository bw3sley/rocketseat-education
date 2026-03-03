import 'dotenv/config'
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'turso',
  schema: './src/infrastructure/db/schema.ts',
  out: './src/infrastructure/migrations',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? 'file:src/infrastructure/db/database.db',
  },
})
