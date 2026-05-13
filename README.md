# Introduction

This is a reporduction of the issue https://github.com/mswjs/msw/issues/2637


```bash
pnpm install
cp .env.example .env
pnpm dev
```

## Relevant files

Mock setup and handlers
- [src/mocks/index.ts](src/mocks/index.ts) - Mock setup and handlers
- [src/mocks/handlers.ts](src/mocks/handlers.ts) - Mock handlers

Server and client entry points
- [src/server.ts](src/server.ts) - Server entry point
- [src/client.tsx](src/client.tsx) - Client entry point

Routes
- [src/routes/index.tsx](src/routes/index.tsx) - Home page
- [src/routes/$id.tsx](src/routes/$id.tsx) - Post page