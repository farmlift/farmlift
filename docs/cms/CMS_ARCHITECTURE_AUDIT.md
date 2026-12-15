# CMS architecture audit

Audit date: 2026-12-15.

## Finding

No CMS exists in the current checkout. There is no admin dashboard, authentication/roles, database client, migration, API, media library, audit log, or editorial workflow. `DATABASE_SCHEMA.md` is a proposal. This audit does not describe a working feature.

## Integration constraint

The requirement is to connect an integrated CMS to the existing Farm Lift website and existing services. No such backend service is present in this repo, so a local JSON editor or client-only admin screen would be disconnected and would not satisfy the requirement.

## Required inputs before backend implementation

- Identify the actual backend/database deployment and its owner.
- Confirm identity provider, roles, and existing user accounts.
- Confirm hosting/network connectivity and migration/backup procedure.
- Define content/media schemas, review roles, consent/rights, retention, and publishing rules.
- Confirm whether the proposed `DATABASE_SCHEMA.md` is approved or superseded.

## Current frontend integration point

The public Next.js App Router consumes local TypeScript modules and server-rendered pages. A CMS adapter can be introduced only after the real API and data contract are available. Keep static content authoritative until a migration plan can preserve it.
