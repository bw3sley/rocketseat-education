import { defineConfig } from 'tsup'

export default defineConfig({
    entry: ['src'],
    splitting: false,
    sourcemap: true,
    clean: true,
    noExternal: ['@saas/auth', '@saas/env'],
    external: [
        '@prisma/client',
        '.prisma/client',
        'prisma/generated/client',
        '@prisma/client-runtime-utils',
    ],
})