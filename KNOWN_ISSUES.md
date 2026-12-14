# Known issues and verification limits

## No automated test suite

The `test` script is an explicit passing placeholder that prints that no suite is defined. It is not test evidence. The current verification commands are ESLint, a production build, and the browser accessibility audit.

## Backend and operational systems are not implemented

This repository has no database implementation, migrations, seeds, admin app, authentication, campaign/application workflow, guide commerce, or donation ledger. `DATABASE_SCHEMA.md` is a proposed design. The NardoPay adapter and checkout route are stubs; no completed payment or donation integration is present.

## Vercel deployment is not configured for this repository

The Vercel CLI and user-wide agent tools are installed and authenticated. This FarmLift repository has not been linked to a Vercel project or deployed. Linking and deployment remain pending an explicit project deployment task and release review.

## Repository hygiene

`apps/web` is the standalone pnpm project and `apps/web/pnpm-lock.yaml` is its authoritative lockfile. The redundant root pnpm lockfile was removed and is ignored. The two ZIP archives remain in the repository folder and are ignored by Git; they were not deleted.