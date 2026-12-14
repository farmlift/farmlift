# Known issues and verification limits

## No automated test suite

The `test` script is an explicit passing placeholder that prints that no suite is defined. It is not test evidence. The current verification commands are ESLint, a production build, and the browser accessibility audit.

## Backend and operational systems are not implemented

This repository has no database implementation, migrations, seeds, admin app, authentication, campaign/application workflow, guide commerce, or donation ledger. `DATABASE_SCHEMA.md` is a proposed design. The NardoPay adapter and checkout route are stubs; no completed payment or donation integration is present.

## Custom domain and automated test suite are pending

The `farmlift` Vercel project is linked to this repository with `apps/web` as its root directory. Production commit `56ec41c` is deployed at `https://farmlift.vercel.app`, and the public homepage returned HTTP 200 on 2026-12-14. No custom domain is configured. The `test` script remains a placeholder; no automated test suite is defined.

- Clean-checkout reproducibility (`git clone` + `pnpm install` + `pnpm run build`)
  has not been verified in this environment: the local `registry.npmjs.org`
  endpoint is unreachable (see P0-004-bis evidence). The existing-checkout
  build is verified passing; the vendored fonts and a11y audit remove the
  previous font-fetch blocker. Verify from a fresh clone once registry
  access is available.

## Repository hygiene

`apps/web` is the standalone pnpm project and `apps/web/pnpm-lock.yaml` is its authoritative lockfile. The redundant root pnpm lockfile was removed and is ignored. The two ZIP archives remain in the repository folder and are ignored by Git; they were not deleted.
