import { defineConfig, type InlineConfig, type UserConfig } from 'vite'

import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  test: {
    globals: true,
    setupFiles: ["./test/setup.ts"],
    environment: "happy-dom"
  }
} as UserConfig & {
  test: InlineConfig
})
