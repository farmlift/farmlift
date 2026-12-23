# FarmLift CRM master plan

Updated: 2026-12-23

## Mission

Extend the existing `apps/web` Next.js site with a secure staff CRM using the owner's existing Supabase project, if that project can be identified and authorized. Preserve the current public site, every existing data source, payment configuration, and the Meta-connected business WhatsApp identity. The repository must not claim a service is live until the external connection and workflow are verified.

## Repository baseline

- Main site: Next.js 16.5.1 App Router, React 19, TypeScript, Tailwind CSS 4 in `apps/web`.
- Existing website is static/content-driven. There was no Supabase dependency, database migration, auth flow, CRM API, or WhatsApp API in the inspected tracked source.
- Main-site local environment names and Vercel `farmlift` production environment names do not include Supabase or Meta credentials. The applicant Vercel project did not return configured environment variables.
- Existing docs describe the CRM and database as proposals, not as deployed systems.
- Public site and PayPal code remain separate from the new `/crm` route namespace.

## Architecture and decision summary

1. Use Supabase Auth with cookie-backed `@supabase/ssr` sessions and the existing project, once its identity and owner-authorized access are verified.
2. Use a request-scoped, user-scoped client; protect each server-rendered page with verified claims and an active staff profile. PostgreSQL RLS is the data authorization boundary.
3. Keep CRM tables prefixed `crm_`; migration is additive and must be reviewed against the actual database before it is applied.
4. Keep public applications disabled by default. No public write path is enabled by the first migration.
5. Store no WhatsApp tokens in the browser. Keep webhook events server-only and idempotent. Keep personal notification recipients separate from the official business sender and require recorded opt-in.
6. Do not migrate, deregister, replace, or test-send against the stated official WhatsApp number without explicit owner authorization and live evidence of its Meta configuration.

## Execution phases

| Phase | Scope | Current state |
|---|---|---|
| 1 | Repository/infrastructure audit | Completed for the visible repo and Vercel env names; Supabase/Meta project identifiers and access are not present |
| 2 | CRM schema and access controls | Additive SQL draft created; not applied to any database |
| 3 | Authentication and dashboard | Supabase SSR plumbing, invite-only sign-in, staff-gated overview, real count queries implemented; requires project env and migration |
| 4 | Leads, contacts, programs, applications, partnerships, tasks and follow-ups | Staff lead intake/list, contacts directory/search, program and partnership records/statuses, application review, task and follow-up records are implemented against the pending migration; public applicant intake and broader workflows remain |
| 5 | WhatsApp webhook/inbox/send | Signed inbound verification/persistence/status and mobile inbox/text reply are coded but unconfigured; Meta identifiers/secrets and template approvals are absent; no live message has been sent |
| 6 | Admin notification funnel | Schema only; sender/recipient/consent and template approval are absent |
| 7 | Follow-ups and automation | Staff follow-up/task create and completion/status records implemented; no scheduler, worker, notification or automation is configured |
| 8 | Reporting | Dashboard stage/volume counts read actual records; date-filtered reports, trends, staff analytics and exports remain unimplemented |
| 9 | Security, integration tests, production deployment | Lint/build pass, five webhook policy unit tests pass and local 29-route axe audit has zero findings; database-backed tests and production CRM verification remain unavailable |

## Acceptance gates

The complete acceptance checklist is in `docs/IMPLEMENTATION_STATUS.md`. A green Next.js build is not evidence that Supabase Auth, database writes, Meta webhooks, WhatsApp delivery, personal notifications, or RLS work in production.

