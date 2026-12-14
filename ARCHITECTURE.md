# Farm Lift website architecture

## Runtime

`apps/web` is a standalone Next.js 16 application using the App Router, React 19, TypeScript, Tailwind CSS 4, and pnpm. Its public route tree is under `apps/web/app/`.

```text
Browser
  └─ Next.js App Router (apps/web/app)
      ├─ Public pages (about, programmes, regions, contact, resources, etc.)
      ├─ Content modules (apps/web/lib/content)
      ├─ POST /api/paypal/create
      │   └─ PayPal sandbox Orders API adapter (apps/web/lib/paypal.ts)
      └─ POST /api/payments/create
          └─ Legacy endpoint disabled (HTTP 410; NardoPay adapter removed)
```

The public pages use local TypeScript content modules for programme and country information. Shared layout components live in `apps/web/app/components/`. Metadata, sitemap, robots rules, and Open Graph image generation are implemented in the app directory.

## Fonts and styling

Global styles and design tokens are in `apps/web/app/globals.css`. Geist and Geist Mono are local variable font files under `apps/web/app/fonts/`, loaded through `next/font/local`. The production build therefore does not fetch fonts from Google at build time.

## Payment boundary

The PayPal adapter is sandbox-only and refuses to run unless `PAYPAL_ENV=sandbox`. The Orders API create route, donate form, approval redirect, capture, and return/cancel pages are implemented, but end-to-end payment has not been verified because the PayPal sandbox API returned a transport error from this environment. The Donate SDK button is available only when its sandbox hosted button ID is configured; that ID is currently absent. `POST /api/payments/create` is a legacy endpoint that returns HTTP 410; the NardoPay adapter has been removed. There is no verified webhook, persistent donation record, or live payment path.

## Not implemented

There is no database connection, SQL migration or seed set, admin application, authentication system, campaign/application backend, guide store, order ledger, beneficiary records, or donation ledger in this repository snapshot. `DATABASE_SCHEMA.md` describes a proposal, not a deployed or implemented schema.

## Verification and deployment

`pnpm run lint` runs ESLint. `pnpm run build` has been verified to complete using the local fonts. `pnpm run check` runs lint and a Playwright/Axe audit on 14 public routes; the current audit passes with zero violations. `pnpm run test` is a placeholder and does not run a test suite.

The Vercel CLI, agent plugin, and user-wide MCP connection are configured. This repository is not linked to a Vercel project and has not been deployed.
