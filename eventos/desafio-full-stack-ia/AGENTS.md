# Copilot Instructions — desafio-full-stack-ia (Webhook Inspector)

## Overview
A full-stack **Webhook Inspector** tool (similar to webhook.site). It exposes a capture endpoint that stores any incoming HTTP request, then lets users browse and inspect those requests in a React UI. The project is a pnpm monorepo containing two packages: `api` and `web`.

---

## Tech Stack

### Monorepo
- **Package manager**: `pnpm@10.30.3` with workspaces (`api`, `web`)
- **Root scripts**: none — all commands run inside `api/` or `web/`

### API (`api/`)
| Concern | Library |
|---|---|
| HTTP server | Fastify v5 |
| Validation / serialisation | Zod + `fastify-type-provider-zod` |
| ORM | Drizzle ORM (PostgreSQL / `pg` driver) |
| Schema → Zod | `drizzle-zod` |
| API docs | `@fastify/swagger` + `@scalar/fastify-api-reference` at `/docs` |
| CORS | `@fastify/cors` |
| UUID generation | `uuidv7` |
| Runtime TS | `tsx` |
| Seed data | `@faker-js/faker` |
| Linting / formatting | Biome 2.4.5 |

### Web (`web/`)
| Concern | Library |
|---|---|
| UI framework | React 19 |
| Build tool | Vite 7 |
| Routing | TanStack Router v1 (file-based, auto code-splitting) |
| Styling | Tailwind CSS v4 (via `@tailwindcss/vite` plugin) |
| Style utilities | `tailwind-merge`, `tailwind-variants` |
| Icons | `lucide-react` |
| Layout panels | `react-resizable-panels` |
| Code highlighting | `shiki` |
| Primitives | `@radix-ui/react-checkbox` |
| Linting / formatting | Biome 2.4.5 |

---

## Build & Run Commands

### API
```bash
# Development (hot-reload, loads .env)
pnpm dev          # tsx watch --env-file=.env src/server.ts   → :3333

# Database
pnpm db:generate  # drizzle-kit generate
pnpm db:migrate   # drizzle-kit migrate
pnpm db:studio    # drizzle-kit studio
pnpm db:seed      # tsx --env-file=.env src/db/seed.ts

# Format
pnpm format       # biome format --write
```

### Web
```bash
pnpm dev          # vite                 → :5173 (default)
pnpm build        # tsc -b && vite build
pnpm preview      # vite preview
pnpm format       # biome format --write
```

### Required env vars (API — `.env`)
```
PORT=3333                  # optional, defaults to 3333
NODE_ENV=development       # development | production | test
DATABASE_URL=postgresql://... # required, must be a valid URL
```

---

## Architecture Patterns

### API Route Pattern
Every route is a **`FastifyPluginAsyncZod`** exported as a named constant and registered in `server.ts`:

```ts
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";

export const myRoute: FastifyPluginAsyncZod = async (app) => {
  app.get("/api/resource", {
    schema: {
      summary: "...",
      tags: ["..."],
      querystring: z.object({ ... }),
      response: { 200: z.object({ ... }) },
    },
  }, async (request, reply) => { ... });
};
```

Register in `server.ts`:
```ts
app.register(myRoute);
```

### Database (Drizzle)
- Dialect: PostgreSQL, `casing: "snake_case"` everywhere (ORM and `drizzle.config.ts`)
- Schema files live in `api/src/db/schema/` and are barrel-exported from `index.ts`
- `db` instance is exported from `api/src/db/index.ts`
- Path alias `@/` resolves to `api/src/`

#### `webhooks` table schema
```ts
{
  id:            text  PK  default uuidv7()
  method:        text  NOT NULL
  pathname:      text  NOT NULL
  ip:            text  NOT NULL
  statusCode:    integer NOT NULL default 200
  contentType:   text  nullable
  contentLength: integer nullable
  queryParams:   jsonb<Record<string,string>> nullable
  headers:       jsonb<Record<string,string>> NOT NULL
  body:          text  nullable
  createdAt:     timestamp NOT NULL defaultNow()
}
```

### HTTP Route Conventions
| Route | Method | Purpose |
|---|---|---|
| `POST /capture/*` (any method) | `app.all` | Capture incoming webhook |
| `GET /api/webhooks` | GET | List webhooks (cursor-based pagination) |
| `GET /api/webhooks/:id` | GET | Get single webhook |
| `DELETE /api/webhooks/:id` | DELETE | Delete webhook |
| `GET /docs` | — | Scalar API reference UI |

Capture endpoint strips the `/capture` prefix and stores the remainder as `pathname`.

### Pagination
`list-webhooks` uses **cursor-based pagination** (keyset): `cursor` is a webhook `id`; the query filters `id < cursor` ordered by `id DESC`, leveraging uuidv7 time-ordering.

### Web Routing
TanStack Router file-based routing under `web/src/routes/`:
- `__root.tsx` — root layout: `PanelGroup` (horizontal) with a resizable `<Sidebar>` (20 %) and `<Outlet>` (80 %)
- `index.tsx` — webhook detail view (request overview, query params, headers, body)
- Route tree is auto-generated to `web/src/routeTree.gen.ts` — **do not edit manually**

---

## Code Conventions

### Biome (both packages — identical config)
- **Indent**: tabs
- **Line width**: 80
- **Quotes**: double
- **Linter**: `recommended` rule set
- **Imports**: auto-organised (`organizeImports: on`)
- Run `pnpm format` in the relevant package to auto-fix

### TypeScript
- `typescript ~5.9.3` in both packages
- Strict mode implied by Biome linter rules
- API uses `@/` path alias for `src/`
- Web uses standard relative imports

### Component Conventions (web)
- Components are plain functional components with named exports
- Styling exclusively via Tailwind CSS utility classes
- Use `tailwind-variants` (`tv()`) for variant-based component APIs
- Use `tailwind-merge` (`cn()` pattern) for conditional class merging
- UI primitives live in `web/src/components/ui/`
- Feature components live in `web/src/components/`

### Seed Data
`api/src/db/seed.ts` generates realistic Stripe-style webhook payloads using `@faker-js/faker`. Extend it by adding new event types to the `stripeEvents` array and updating `generateStripeWebhook()`.

---

## Notable Project-Specific Patterns

1. **All-methods capture**: `app.all("/capture/*", ...)` accepts any HTTP verb so any tool can send webhooks to it.
2. **UUIDv7 PKs**: time-sortable IDs mean `ORDER BY id DESC` is equivalent to creation-time ordering — no separate index on `createdAt` needed for pagination.
3. **drizzle-zod bridge**: `createSelectSchema(webhooks)` is used directly in route response schemas — schema and validation stay in sync automatically.
4. **Resizable panel layout**: The root layout uses `react-resizable-panels` so users can resize the sidebar/detail split.
5. **Shiki for code display**: `web/src/components/ui/code-block.tsx` uses Shiki for syntax-highlighted JSON body rendering.
6. **No ORM relations needed**: Single `webhooks` table — all data is self-contained per row.
