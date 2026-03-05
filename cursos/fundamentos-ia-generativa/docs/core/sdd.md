# Software Design Document (SSD) - Project VibeCheck

## 1. Stack tecnológica

- **Linguagem:** TypeScript (Node.js LTS)
- **Framework:** Fastify (pela performance e tipagem)
- **Banco de dados:** In-Memory Array (apenas para este MVP, para focar na lógica)
- **Arquitetura:** Camadas simplificadas (routes -> controller -> service)
- **Testes:** Testes unitários (Vitest)

## 2. Estrutura de pastas

/src
    /controllers (Lógica HTTP)
    /services (Regras de negócio e persistência)
    /types (Definições de interface TS)
    server.ts (entry point)

## 3. Contratos de API (endpoints)

### POST /feedbacks

**Request Body:**

```json
{
    "content:" "string" // Obrigatório 
}
```

**Response Success (201 Create)**:

JSON

#

```json
{
    "id": "uuid-v4",
    "content": "string",
    "sentiment": "POSITIVE | NEUTRAL | NEGATIVE",
    "createdAt": "ISO-8601 string"
}
```

**Response Error (400 Bad Request)**

JSON

#

```json
{
    "error": "Feedback must be between 10 and 500 characters"
}
```