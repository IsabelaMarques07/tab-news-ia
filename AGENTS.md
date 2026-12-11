# AGENTS.md

Projeto do curso de IA do Filipe Deschamps: um site em Next.js.

## Stack

- Next.js (App Router, Turbopack), com versão fixada em `package.json`
- React
- JavaScript puro (sem TypeScript, Tailwind ou `next.config`)
- ESLint (`eslint-config-next/core-web-vitals`) e Prettier (configuração padrão)
- Husky + lint-staged: o hook de pre-commit roda `eslint --fix` e `prettier --write` nos arquivos staged
- Node.js 24
- PostgreSQL 19 no Docker (`infra/compose.yaml`), acessado com `pg` pelo módulo `infra/database.js`
- Vitest: testes E2E que sobem o build de produção (`tests/servidor.js`)

## Comandos

- `npm run dev`: servidor de desenvolvimento em http://localhost:3000
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm run lint`: verifica o código com o ESLint
- `npm test`: faz o build e roda os testes (o Postgres precisa estar de pé)
- `npm run format`: formata os arquivos com o Prettier
- `docker compose -f infra/compose.yaml up -d`: sobe o Postgres local (credenciais em `.env.development`)

## Convenções

- Manter o projeto mínimo: não adicionar dependências ou configuração sem necessidade.
- Toda rota precisa de um teste E2E em `tests/` que acessa o servidor e o banco de verdade (sem mocks).
- Textos e mensagens de commit em português.
- A branch principal é `main`, publicada em github.com/IsabelaMarques07/tab-news-ia.
