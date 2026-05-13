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

## Current issues

- The server mocking implementation requieres a hacky workaround using a pollyfill (see [src/mocks/index.ts](src/mocks/index.ts))
- The 'mocking' is completly separated from the actual tests. You cannot
define the mocks per tests, you just have a global testing environment, which may or may not work with your specific test case.

## Related documentation

- [Browser integration](https://mswjs.io/docs/integrations/browser)
- [Server integration](https://github.com/mswjs/cloudflare/blob/main/README.md)
- [Playwright network mocking](https://playwright.dev/docs/network#missing-network-events-and-service-workers)

> Playwright seems to have a native way of mocking network calls, but they only work in the browser, not in the server. This is different from the MSW approach.