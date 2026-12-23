# CRM integration test report

Updated: 2026-12-23

Status: **LOCAL IMPLEMENTATION PARTIAL; BACKEND INTEGRATION NOT TESTED**.

The repository now contains invite-only Supabase SSR sign-in, a staff-gated dashboard, database-backed lead intake/list and application review routes, plus a draft additive SQL migration. These paths cannot yet be exercised against the intended real backend: no Supabase project URL/key is configured and the migration has not been applied. No claim is made that CRM persistence or role controls have passed an integration test.

## Verified locally

- Next.js lint/build and the site accessibility check passed in the unconfigured local state; see `docs/TESTING_REPORT.md`.
- CRM routes render an explicit setup state when Supabase configuration is absent and do not show fabricated records.
- SQL and runtime connection remain unverified against a PostgreSQL/Supabase instance.

## Required integration tests

1. Test unauthenticated redirect and session refresh; test inactive staff denial.
2. Test every role against allowed and denied rows in RLS.
3. Test lead creation, duplicate detection, privacy consent and default-disabled public applications.
4. Test application review authorization and audit activity.
5. Test webhook signature acceptance/rejection, replay idempotency, retries and status callbacks.
6. Test Cloud API sandbox messages and notification consent without contacting real customers.
7. Review a disposable database migration, backup and rollback before production use.
