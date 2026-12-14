# Farm Lift website architecture

## Runtime

`apps/web` is a standalone Next.js 16 application using the App Router, React 19, TypeScript, Tailwind CSS 4, and pnpm. Its public route tree is under `apps/web/app/`.

```text
Browser
  └─ Next.js App Router (apps/web/app)
      ├─ Public pages (about, programmes, regions, contact, resources, etc.)
      ├─ Content modules (apps/web/lib/content)
      └─ POST /api/payments/create
          └─ NardoPay adapter stub (apps/web/lib/nardopay.ts)
```

The public pages use local TypeScript content modules for programme and country information. Shared layout components live in `apps/web/app/components/`. Metadata, sitemap, robots rules, and Open Graph image generation are implemented in the app directory.

## Fonts and styling

Global styles and design tokens are in `apps/web/app/globals.css`. Geist and Geist Mono are local variable font files under `apps/web/app/fonts/`, loaded through `next/font/local`. The production build therefore does not fetch fonts from Google at build time.

## Payment boundary

`POST /api/payments/create` validates a request and calls `createCheckout`. The NardoPay adapter currently does not make provider requests: it reports that the provider is not configured or throws that the adapter is not implemented. There is no verified webhook or donation reconciliation path. The endpoint must not be represented as a working payment system.

## Not implemented

There is no database connection, SQL migration or seed set, admin application, authentication system, campaign/application backend, guide store, order ledger, beneficiary records, or donation ledger in this repository snapshot. `DATABASE_SCHEMA.md` describes a proposal, not a deployed or implemented schema.

## Verification and deployment

`pnpm run lint` runs ESLint. `pnpm run build` has been verified to complete using the local fonts. `pnpm run check` runs lint and a Playwright/Axe audit on 14 public routes; the current audit passes with zero violations. `pnpm run test` is a placeholder and does not run a test suite.

The Vercel CLI, agent plugin, and user-wide MCP connection are configured. This repository is not linked to a Vercel project and has not been deployed.