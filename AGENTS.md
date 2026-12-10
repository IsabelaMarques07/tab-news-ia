# AGENTS.md

Projeto do curso de IA do Filipe Deschamps: um site em Next.js.

## Stack

- Next.js (App Router, Turbopack), com versão fixada em `package.json`
- React
- JavaScript puro (sem TypeScript, Tailwind ou `next.config`)
- ESLint (`eslint-config-next/core-web-vitals`) e Prettier (configuração padrão)
- Husky + lint-staged: o hook de pre-commit roda `eslint --fix` e `prettier --write` nos arquivos staged
- Node.js 24

## Comandos

- `npm run dev`: servidor de desenvolvimento em http://localhost:3000
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier

## Convenções

- Manter o projeto mínimo: não adicionar dependências ou configuração sem necessidade.
- Textos e mensagens de commit em português.
- A branch principal é `main`, publicada em github.com/IsabelaMarques07/tab-news-ia.
