# Known issues and verification limits

## No automated test suite

The `test` script is an explicit passing placeholder that prints that no suite is defined. It is not test evidence. The current verification commands are ESLint, a production build, and the browser accessibility audit.

## Backend and operational systems are not implemented

This repository has no database implementation, migrations, seeds, admin app, authentication, campaign/application workflow, guide commerce, or donation ledger. `DATABASE_SCHEMA.md` is a proposed design. The PayPal sandbox adapter is for checkout flow testing only; no live payment or donation ledger is present.

## Custom domain and automated test suite are pending

The `farmlift` Vercel project is linked to this repository with `apps/web` as its root directory. Production commit `56ec41c` is deployed at `https://farmlift.vercel.app`, and the public homepage returned HTTP 200 on 2026-12-14. No custom domain is configured. The `test` script remains a placeholder; no automated test suite is defined.

- Clean-checkout reproducibility (`git clone` + `pnpm install` + `pnpm run build`)
  has not been verified in this environment: the local `registry.npmjs.org`
  endpoint is unreachable (see P0-004-bis evidence). The existing-checkout
  build is verified passing; the vendored fonts and a11y audit remove the
  previous font-fetch blocker. Verify from a fresh clone once registry
  access is available.

## Repository hygiene

- PayPal sandbox integration is wired behind `PAYPAL_ENV=sandbox`:
  the Orders API test form, order creation, approval redirect, capture, and
  return/cancel pages run in sandbox only. The PayPal Donate SDK button is
  available when `PAYPAL_DONATE_HOSTED_BUTTON_ID_SANDBOX` is configured.
  Outside sandbox, the donate page shows the
  pre-operational copy with a disabled form. There is no live payment path.
  Webhook signature verification is not implemented (no public receiver in
  this environment). Donations are not persisted — the PayPal sandbox is
  the source of truth for this packet; a database is still absent.
- PayPal sandbox integration status (verified 2026-12-14):
  - Code exists and builds: adapter in `apps/web/lib/paypal.ts`, Orders API
    create route in `apps/web/app/api/paypal/create/route.ts`, donate page
    gating in `apps/web/app/donate/page.tsx`, return/cancel pages.
  - Build, lint, and a11y check PASS; live path hard-refused by code
    (`PAYPAL_ENV !== "sandbox"` throws).
  - **Unverified end-to-end**: the PayPal sandbox API
    (`api-m.sandbox.paypal.com`) returned a transport error from this
    environment. OAuth, order creation, approval redirect, and capture have
    never completed successfully against the sandbox.
  - The PayPal Donate SDK hosted button ID
    (`PAYPAL_DONATE_HOSTED_BUTTON_ID_SANDBOX`) is not configured, so the SDK
    path is inert.
  - Webhook signature verification is stubbed, not implemented (no public
    receiver in this environment).
  - Donations are not persisted — no database exists. The deployed site
    shows the pre-operational donate page unless `PAYPAL_ENV=sandbox` is set
    on Vercel; Vercel reports no production environment variables configured
    for the project, and the live donate page returned pre-operational copy.
- Product sales are not implemented: there is no product catalogue, trusted
  server-side product pricing, inventory, or fulfillment flow. The Orders API
  form above is a sandbox donation test, not a product checkout.

`apps/web` is the standalone pnpm project and `apps/web/pnpm-lock.yaml` is its authoritative lockfile. The redundant root pnpm lockfile was removed and is ignored. The two ZIP archives remain in the repository folder and are ignored by Git; they were not deleted.
