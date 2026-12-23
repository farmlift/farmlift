# Farm Lift website architecture

Architecture inspection date: 2026-12-23. This file replaces a stale description that incorrectly called the checkout sandbox-only and the repository undeployed. `KNOWN_ISSUES.md` contains operational limitations and deployment evidence; environment secrets are never documented here.

## Runtime and routes

`apps/web` is a standalone Next.js 16.5.1 App Router application using React 19, TypeScript, Tailwind CSS 4, and pnpm. Public pages are under `apps/web/app/`; shared UI is under `apps/web/app/components/`; program and geographic reference content is stored in static TypeScript modules under `apps/web/lib/content/`. Local Geist font files are loaded with `next/font/local`.

The app includes route-level metadata, `sitemap.ts`, `robots.ts`, and an Open Graph image generator. It does not have locale route variants or a content-managed publishing system.

## Data and backend

There was no connected database, SQL migration or seed set, authentication, administrator dashboard, CMS, farmer application workflow, guide catalogue/store, newsletter service, media library, private file delivery, or application/donation ledger in this repository. As of 2026-12-23, an additive CRM migration draft and Supabase SSR-backed invite-only CRM sign-in/dashboard have been added under `apps/web`; they are not connected to or applied against a live database. No lead/application/WhatsApp workflow is yet operational. `DATABASE_SCHEMA.md` remains a broader proposal; `apps/web/supabase/migrations/202612230001_crm_core.sql` is the new CRM-specific migration draft and must be reviewed against the verified owner-controlled project before application.

API routes include `POST /api/paypal/create` and a legacy `POST /api/payments/create` endpoint documented as disabled. No CMS or application endpoints are present.

## Payment boundary

`apps/web/lib/paypal.ts` implements PayPal Orders API create/capture in USD and selects Sandbox or Live from server environment configuration. `apps/web/app/donate/page.tsx` presents one-time contribution checkout and a live LLC/not-tax-deductible notice when configured for live mode. The Sandbox Donate SDK is conditional on a sandbox hosted-button ID. See `KNOWN_ISSUES.md` for the last recorded production verification and outstanding webhook, ledger, refund, recurring, product checkout, and expanded checkout limitations. Never place secret values in source, docs, or client bundles.

The presence of live configuration is not evidence that every buyer payment method is eligible or that the entire product, recurring, refund, or reconciliation lifecycle is implemented.

## Deployment and verification

Recent repository history includes the P0-027 release and metadata follow-up commits. `KNOWN_ISSUES.md` records the Vercel alias, production commit, and verification limits. This checkout's Vercel project association and deployed environment are not inferred from Git alone. Verify deployment state from current Vercel/Git evidence before relying on it.

The `apps/web` scripts provide lint, build, an accessibility check, and a placeholder test script. The placeholder exits successfully without running a test suite.
