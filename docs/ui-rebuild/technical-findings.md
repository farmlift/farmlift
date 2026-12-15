# Technical findings and implementation boundaries

## Repository facts inspected 2026-12-15

- Next.js 16.5.1 App Router, React 19, TypeScript, Tailwind CSS 4, pnpm.
- Public content is static React/TypeScript; only programme and country modules are present as structured content.
- API handlers found: `POST /api/paypal/create` and legacy `POST /api/payments/create` (the latter is documented as disabled/410).
- There are no DB client packages, migrations, seeds, authentication, admin app, application workflow, guide store, newsletter service, media library, or private-file delivery implementation.
- `DATABASE_SCHEMA.md` is a proposal, not a connected database schema.
- The only local files under `apps/web/public/` are framework utility SVGs. No approved farm photography, video, farmer-story media, or guide-cover catalogue is present there.
- `apps/web/app/sitemap.ts`, `robots.ts`, route metadata, and Open Graph image generation exist. No multilingual route structure or `hreflang` implementation was found.

## Payment facts and documentation conflict

The code in `apps/web/lib/paypal.ts` supports `PAYPAL_ENV` values `sandbox` and `live`, USD Orders API create/capture, and server-side credentials. `apps/web/app/donate/page.tsx` renders a one-time USD donation path and shows the LLC/not-tax-deductible notice in live mode. `KNOWN_ISSUES.md` reports that the live OAuth check passed but says no real-money transaction was performed, and calls out absent webhook verification, ledger, refunds/reconciliation automation, and product checkout. It also reports that the Sandbox Donate SDK ID is absent. Therefore, “live payments configured” does not mean every requested payment method, recurring donation, product order, or settlement workflow has been verified.

`ARCHITECTURE.md` contains stale statements that conflict with the code, recent Git history, and `KNOWN_ISSUES.md` (sandbox-only, no live path, not deployed, and Vercel link status). It must be corrected from verified Vercel/Git evidence before being treated as current deployment documentation. Do not use it as the authority for live configuration.

## SEO and GEO

The app has route metadata, sitemap, robots, and Open Graph support. There is no CMS editor, keyword research dataset, search analytics integration, country-specific content model, locale routing, or source/review workflow. Country slug pages are not proof of operations in those countries. Search ranking and AI answer placement cannot be guaranteed.

## PayPal PPCP request status

This task did not perform production credential calls, an eligibility probe, or any payment. Current code inspection shows no PayPal JS SDK v6 initialization, `findEligibleMethods`, or multi-method button sessions. The attached PPCP packet contains account/SDK claims that need verification against current official PayPal technical docs and the account's eligible methods before implementation. PayPal secrets must remain server-side. Do not add speculative methods or report account approval without evidence.

## Security and privacy implications

Applications, contact messages, newsletter lists, farmer stories, image consent, guide downloads, and payment reconciliation all involve personal, financial, or licensed data. Adding UI alone would not create safe storage, access controls, consent records, or deletion handling. Do not collect those data until the backend and governance requirements exist.
