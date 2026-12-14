# Farm Lift International

**Empowering Farmers. Transforming East Africa.**

## Current status

This repository contains an early, pre-operational public website for Farm Lift International. The website is built with Next.js, React, TypeScript, and Tailwind CSS in `apps/web`. Public pages describe the organisation and its proposed programmes and regions; they do not establish that the organisation is registered or operational.

The repository does not contain the planned database implementation, admin platform, campaign/application workflows, guide commerce, or donation ledger. `DATABASE_SCHEMA.md` is a proposed design only. The payment route is a provider integration stub, not a functioning checkout or donation system.

## Repository structure

- `apps/web/` — Next.js public website and its standalone pnpm workspace.
- `prototype/` — original static HTML/CSS reference.
- `docs/decisions/` — recorded architecture decisions.
- `DATABASE_SCHEMA.md` — proposed database design; not implemented.
- `apps/web/scripts/a11y-audit.mjs` — browser-based accessibility audit for public routes.

## Development

From `apps/web/`:

```sh
pnpm install
pnpm dev
```

The development server runs at `http://localhost:3100`.

## Checks

From `apps/web/`:

- `pnpm run lint` runs ESLint.
- `pnpm run build` creates the production build. Geist and Geist Mono are loaded from local font files so the build does not need Google Fonts.
- `pnpm run check` runs lint and the Axe accessibility audit across 14 public routes. The current audit passes with zero violations.
- `pnpm run test` is an explicit placeholder; no automated test suite is defined yet.

## Integrity

Farm Lift International is proposed as an international agricultural development NGO. Blaine, Minnesota is a proposed headquarters location only. No registration, tax-exempt status, board, staff, partners, donors, beneficiaries, or impact figures are claimed. Programme areas and country operations are labelled Planned, Prospective, or Pre-operational.

## Deployment

The Vercel project `farmlift` is linked to this repository with `apps/web` as its root directory. Production deployment `71f6825` is live at [https://farmlift.vercel.app](https://farmlift.vercel.app); an unauthenticated GET to the homepage returned HTTP 200 on 2026-12-14. No custom domain is configured in Vercel.
