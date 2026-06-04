import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  test: {
    include: ['src/**/*.spec.ts'],
    globals: true,
    environment: 'node',
    fileParallelism: false,
    exclude: ['dist/**'],
  },
})
