# Introduction

This is a reproduction of the issue https://github.com/mswjs/msw/issues/2637

```bash
pnpm install
pnpm dev
```

## Relevant files

`@msw/playwright` integration
- [tests/playwright.setup.ts](tests/playwright.setup.ts) — Playwright fixture with `network.use()` per test
- [tests/msw-playwright.test.ts](tests/msw-playwright.test.ts) — E2E tests demonstrating what works today

Routes
- [src/routes/index.tsx](src/routes/index.tsx) — Home page (SSR loader)
- [src/routes/no-ssr.tsx](src/routes/no-ssr.tsx) — Client-side fetch demo
- [src/routes/$id.tsx](src/routes/$id.tsx) — Post page (SSR loader)

## Running tests

```bash
pnpm exec playwright install
pnpm test:chrome # Only chromium browsers
```

One tests runs, and the other doesnt, the onyl difference is that one uses SSR and the other doesn't.
This occurs becuase the mocks are scoped to the browser context.

Still pending to figure out how to mock the server-side fetch.

## Related documentation

- [`@msw/playwright`](https://github.com/mswjs/playwright)
- [`@msw/cloudflare`](https://github.com/mswjs/cloudflare)
- [Next.js RSC testing demo (`setupRemoteServer`)](https://github.com/kettanaito/nextjs-rsc-testing)
- [Playwright network mocking](https://playwright.dev/docs/network)
