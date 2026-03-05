# Product Requirements Document (PRD) - Project VibeCheck

## 1. Visão do projeto

O VibeCheck é uma API minimalista para coleta de feedbacks anônimos. O objetivo é permitir que usuários enviem opiniões rápidas sobre um serviço, que serão analisadas automaticamente quanto ao sentimento.

## 2. Regras de negócio (constraints)

1. **Anonimato total:** Não devemos armazenar IP, User-ID ou e-mail do usuário. Apenas o conteúdo da mensagem.
2. **Validação de conteúdo:** O feedback deve ter no mínimo 10 caracteres e no máximo 500 caracteres.
3. **Análise de sentimento (simulado):** Todo feedback salvo deve ter um campo `sentiment` preenchido automaticamente.
    - Se o texto contiver palavras como "ótimo", "bom", "excelente" -> `POSITIVE`
    - Se o texto contiver "ruim", "lento", "erro" -> `NEGATIVE`
    - Caso contrário -> `NEUTRAL`

## 3. Fluxos principais

- O cliente envia um JSON com a mensagem.
- O sistema vlaida, processa o sentimento e salva em memória.
- O sistema retorna o objeto salvo com o ID gerado e o timestamp.
