# Spec: Persistência de Feedbacks com SQLite + DrizzleORM

## Contexto

Atualmente os feedbacks são armazenados em um array em memória (`feedbacks: Feedback[]`) em `src/services/feedback.service.ts`. Os dados são perdidos a cada restart do servidor. Esta spec descreve a migração para SQLite com DrizzleORM, mantendo compatibilidade com a camada HTTP existente e os testes unitários.

---

## Dependências novas

| Pacote                    | Tipo | Propósito                            |
|---------------------------|------|--------------------------------------|
| `drizzle-orm`             | prod | ORM query builder                    |
| `better-sqlite3`          | prod | Driver SQLite síncrono para Node.js  |
| `drizzle-kit`             | dev  | CLI para geração e execução de migrations |
| `@types/better-sqlite3`   | dev  | Tipos TypeScript do driver           |

```bash
npm install drizzle-orm better-sqlite3
npm install -D drizzle-kit @types/better-sqlite3
```

---

## Arquivos novos

### `src/db/schema.ts`

Define a tabela `feedbacks` com DrizzleORM SQLite:

```ts
import { sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const feedbacksTable = sqliteTable('feedbacks', {
  id:        text('id').primaryKey(),
  content:   text('content').notNull(),
  sentiment: text('sentiment', { enum: ['POSITIVE', 'NEUTRAL', 'NEGATIVE'] }).notNull(),
  createdAt: text('created_at').notNull(),
})
```

### `src/db/index.ts`

Cria e exporta a instância do client DrizzleORM. O caminho do arquivo `.db` é configurável via `DATABASE_URL` (default: `./vibecheck.db`):

```ts
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'

const sqlite = new Database(process.env.DATABASE_URL ?? './vibecheck.db')
export const db = drizzle(sqlite, { schema })
```

### `drizzle.config.ts` (raiz do projeto)

```ts
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'sqlite',
  schema:  './src/db/schema.ts',
  out:     './src/db/migrations',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? './vibecheck.db',
  },
})
```

### `src/db/migrations/` (pasta gerada pelo drizzle-kit)

Gerada automaticamente por `npm run db:generate`. Contém os arquivos `.sql` das migrations e o snapshot de metadados do Drizzle. **Deve ser commitada no repositório.**

---

## Arquivos modificados

### `src/services/feedback.service.ts`

| Antes | Depois |
|---|---|
| `const feedbacks: Feedback[]` | Removido |
| `feedbacks.push(feedback)` | `db.insert(feedbacksTable).values({...}).returning()` |
| `getAllFeedbacks()` retorna array | `db.select().from(feedbacksTable)` |
| `clearFeedbacks()` | **Mantida** — continua sendo usada nos testes unitários |

- `analyzeSentiment(content)` — sem alterações (lógica pura).
- As assinaturas públicas de `createFeedback`, `getAllFeedbacks` e `clearFeedbacks` são mantidas.
- Exportar `setDb(client)` para permitir que os testes unitários injetem um banco SQLite `:memory:` isolado, substituindo a dependência do arquivo `.db` de produção.
- `clearFeedbacks` passa a executar `db.delete(feedbacksTable)` internamente, em vez de limpar o array.

### `src/types/feedback.ts`

Adicionar o tipo inferido do schema para uso tipado:

```ts
import type { feedbacksTable } from '../db/schema'

export type FeedbackRow = typeof feedbacksTable.$inferSelect
```

A interface `Feedback` existente pode ser mantida ou substituída por `FeedbackRow` — ambas são equivalentes.

### `tests/feedback.service.test.ts` — **sem alterações**

Os testes unitários existentes são preservados integralmente. Eles continuam testando:

- `analyzeSentiment` — função pura, sem dependência de banco.
- `createFeedback` — via `setDb` (injetado no `beforeAll`) e `clearFeedbacks` (no `beforeEach`) para garantir isolamento entre casos.

A única adição necessária é o setup inicial para injetar o banco in-memory:

```ts
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'
import {
  analyzeSentiment,
  createFeedback,
  clearFeedbacks,
  setDb,
} from '../src/services/feedback.service'

beforeAll(() => {
  const sqlite = new Database(':memory:')
  const testDb = drizzle(sqlite)
  migrate(testDb, { migrationsFolder: './src/db/migrations' })
  setDb(testDb)
})

// Todos os describe/it existentes permanecem sem modificação
```

### `tests/feedback.integration.test.ts` — **arquivo novo**

Testa o fluxo completo HTTP (Fastify + routes + controller + service + SQLite `:memory:`). Não substitui os testes unitários — valida o comportamento de ponta a ponta:

- `POST /feedbacks` retorna 201 com o objeto persistido.
- `POST /feedbacks` com body inválido retorna 400.
- O campo `sentiment` é classificado corretamente no fluxo integrado.
- Dados persistidos sobrevivem a múltiplas requisições dentro da mesma sessão de teste.

```ts
import { describe, it, expect, beforeAll, afterEach } from 'vitest'
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'
import { setDb } from '../src/services/feedback.service'
import { feedbacksTable } from '../src/db/schema'
import { buildApp } from '../src/app' // server factory a ser extraído de server.ts

let app: Awaited<ReturnType<typeof buildApp>>
let testDb: ReturnType<typeof drizzle>

beforeAll(async () => {
  const sqlite = new Database(':memory:')
  testDb = drizzle(sqlite)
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
})
```

> **Pré-requisito:** extrair a criação do servidor em uma função `buildApp()` dentro de `src/app.ts`, separando a inicialização do Fastify do `fastify.listen()` em `server.ts`. Isso permite que os testes de integração instanciem o app sem abrir porta de rede.

### `package.json`

Adicionar scripts:

```json
{
  "scripts": {
    "db:generate": "drizzle-kit generate",
    "db:migrate":  "drizzle-kit migrate",
    "db:studio":   "drizzle-kit studio"
  }
}
```

### `.gitignore`

Adicionar o arquivo de banco gerado em runtime:

```
vibecheck.db
vibecheck.db-shm
vibecheck.db-wal
```

---

## Estratégia de migrations

1. Alterar `src/db/schema.ts`.
2. Rodar `npm run db:generate` → gera novo arquivo SQL em `src/db/migrations/`.
3. Rodar `npm run db:migrate` → aplica as migrations pendentes ao banco.
4. Opcionalmente, executar as migrations na inicialização do servidor (`server.ts`) para garantir que o banco esteja sempre atualizado em ambientes de deploy.

---

## Fluxo de dados atualizado

```
POST /feedbacks
  └─> feedbackRoutes        (Zod validation — sem mudança)
        └─> createFeedbackHandler  (controller — sem mudança)
              └─> createFeedback(content)   (service)
                    ├─> analyzeSentiment(content)       [lógica pura — sem mudança]
                    └─> db.insert(feedbacksTable)       [novo: persiste no SQLite]

GET /feedbacks  (endpoint futuro, já suportado pelo service)
  └─> getAllFeedbacks()
        └─> db.select().from(feedbacksTable)
```

---

## Critérios de aceitação

- [ ] `POST /feedbacks` persiste o registro no arquivo `.db`.
- [ ] Dados sobrevivem ao restart do servidor.
- [ ] `npm run db:generate` gera migrations sem erros.
- [ ] `npm run db:migrate` aplica o schema a um banco vazio sem erros.
- [ ] `DATABASE_URL` permite apontar para caminho customizado.
- [ ] **Todos os testes unitários existentes continuam passando sem modificação de lógica** (`analyzeSentiment` e `createFeedback`).
- [ ] Testes de integração cobrem `POST /feedbacks` com retorno 201, 400 por conteúdo inválido e 400 por campo ausente.
- [ ] Testes unitários e de integração são executados com `npm test` e passam de forma isolada.
- [ ] Nenhum dado de usuário (IP, e-mail, ID) é armazenado — apenas `content`, `sentiment`, `id` e `createdAt`.

---

## Decisões técnicas

| Decisão | Alternativa descartada | Motivo |
|---|---|---|
| `better-sqlite3` (síncrono) | `@libsql/client` (async) | Mais simples para MVP local, sem overhead de async no service |
| Migrations via `drizzle-kit generate` | `drizzle-kit push` | Rastreável em git, seguro para ambientes de produção |
| Banco in-memory nos testes | Arquivo `.db` temporário | Sem I/O em disco, isolamento garantido, execução mais rápida |
| `setDb()` para injeção de dependência | `vi.mock` do módulo inteiro | Menos acoplamento, mais explícito e testável sem magic |
| Testes unitários preservados + novos testes de integração | Unificar tudo em testes de integração | Testes unitários validam lógica pura de forma rápida; testes de integração validam o fluxo HTTP completo — responsabilidades distintas |
| `buildApp()` factory em `src/app.ts` | Testar via porta de rede real | `fastify.inject()` é mais rápido, não depende de porta disponível e evita conflitos em CI |
