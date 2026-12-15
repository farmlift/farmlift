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

- PayPal one-time donation checkout supports both Sandbox and live modes.
  Production mode uses `PAYPAL_ENV=live`, the server-side Orders API create
  and capture flow, and live-specific credentials. The live OAuth check passed
  on 2026-12-15; no real-money transaction was performed as part of deployment
  verification. Only one-time USD contributions are supported; monthly giving
  and product checkout are not implemented.
  The live donate page states that contributions go to Farm Lift International
  LLC and are not tax-deductible. A donor return showing `COMPLETED` reflects
  PayPal's capture response; this site does not send email confirmations.
- Payment limitations: webhook signature verification is not implemented,
  there is no donation database or reconciliation ledger, and refunds,
  disputes, and recovery when a donor does not return to the site must be
  managed in PayPal. The PayPal Donate SDK remains Sandbox-only and requires
  `PAYPAL_DONATE_HOSTED_BUTTON_ID_SANDBOX`.
- Live checkout configuration status (2026-12-15): Vercel Production has
  `PAYPAL_ENV`, `PAYPAL_CLIENT_ID_LIVE`, and `PAYPAL_CLIENT_SECRET_LIVE`;
  credential values are not stored in the repository. The live credentials
  passed OAuth authentication. Full live order creation, donor approval, and
  capture were not exercised; completing a live capture would move real money.
- The Sandbox API's complete order / approval / capture path remains unverified
  end-to-end. No sandbox Donate SDK hosted button ID is configured.
- Product sales are not implemented: there is no product catalogue, trusted
  server-side product pricing, inventory, or fulfillment flow. The Orders API
  form is for one-time contributions and is not a product checkout.

`apps/web` is the standalone pnpm project and `apps/web/pnpm-lock.yaml` is its authoritative lockfile. The redundant root pnpm lockfile was removed and is ignored. The two ZIP archives remain in the repository folder and are ignored by Git; they were not deleted.
