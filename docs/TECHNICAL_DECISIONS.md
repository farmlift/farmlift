# Technical decisions

Updated: 2026-12-23

## ADR-CRM-001 — Keep CRM inside the current Next.js application

- Problem: The owner requested a CRM integrated with the existing FarmLift project.
- Alternatives: Replace the site; build a disconnected prototype; add a separate CRM project; extend `apps/web`.
- Decision: Add the staff namespace under `/crm` in `apps/web`.
- Reason: Preserves existing site and deployment architecture and avoids a second public app.
- Security: Every staff page verifies Supabase claims and an active role profile; data access must also be protected by RLS.
- Cost: No new hosting project; Supabase account cost/plan not established.
- Status: Implemented locally, not deployed.
- Verification: Next.js typecheck/build is pending after the new routes.
- Rollback: Revert CRM-specific files/dependency changes; public routes are unchanged.

## ADR-CRM-002 — Use Supabase SSR sessions and the user's database identity

- Problem: Secure server-rendered staff auth and RLS-aware queries are required.
- Alternatives: Build custom sessions; use local/mock storage; use a supported Supabase SSR client.
- Decision: Use `@supabase/ssr` and `@supabase/supabase-js`, verified claims, and a request-scoped client.
- Reason: Fits the stated existing Supabase infrastructure and avoids custom password/session handling.
- Security: No service-role key is used in the web session; no signup route; RLS remains the database boundary.
- Cost: Open-source packages; no purchase.
- Status: Adapter and invite-only sign-in implemented; no project URL/key present, so real login is not yet operational.
- Verification: Static lint/build only after type errors are fixed; integration tests require an authorized project.
- Rollback: Remove the two packages, `proxy.ts`, `lib/supabase`, and `/crm` routes.

## ADR-CRM-003 — Add only namespaced CRM tables and keep applications closed

- Problem: Existing database schema cannot be inspected from this repository.
- Alternatives: Replace or infer the database; create namespaced, additive objects.
- Decision: Draft only `crm_` tables and functions, with no schema-wide privilege changes or drop/alter of existing tables. Public applications default off and receive no anonymous insertion policy.
- Reason: Limits collision risk and protects existing data while the owner identifies and authorizes the database.
- Security: RLS and explicit table grants; webhook event table is server-only. Review SQL against actual schema before application.
- Cost: No infrastructure resource created.
- Status: Migration file created locally, not run.
- Verification: Structural review only; requires a real Postgres/Supabase migration dry-run and RLS tests.
- Rollback: No live migration has occurred. Any future rollback must be reviewed with a database backup and must preserve CRM records.

## ADR-CRM-004 — Treat Meta WhatsApp and personal notifications as separate stages

- Problem: The prompt names an existing business number and a separate personal admin recipient, but no Meta connection is present in the app.
- Alternatives: Invent configuration; automate WhatsApp Web; wait for official credentials and supported platform access.
- Decision: Implement only after Meta app/WABA details, token handling, webhook secret, policy templates, opt-in and test environment are verified. Never automate personal WhatsApp Web.
- Reason: Prevents number migration and unauthorized messaging.
- Security: Inbound signatures, idempotency and minimal payloads; personal recipient opt-in is mandatory.
- Cost: Potential Meta messaging charges unknown; no messages sent.
- Status: Database foundation only; integration not started.
- Verification: Requires signed webhook fixtures, sandbox delivery evidence and permissioned live verification.
- Rollback: Disable webhook/worker configuration and revoke only credentials explicitly authorized for revocation; never deregister the business number.

## ADR-CRM-005 — Create CRM leads in one database transaction

- Problem: A contact and corresponding lead must be recorded together; separate API inserts can leave an orphan contact on partial failure.
- Alternatives: Sequential browser/API inserts; a database RPC; service-role application code.
- Decision: Use a `crm_create_lead` SQL function that validates input, requires an active staff profile, creates both records and records the initial activity in one transaction.
- Reason: Atomic persistence and no service-role key in the app.
- Security: Function is `SECURITY DEFINER` with a fixed search path and execute granted only to authenticated users; the function checks active staff membership.
- Cost: No additional service.
- Status: Migration and server action implemented; not applied or integration-tested.
- Verification: Requires a disposable Supabase project with authenticated and denied-role tests.
- Rollback: Revert the un-applied migration or, after application, use a reviewed additive migration; do not drop live records.

