# CRM testing report

Updated: 2026-12-23

## Completed checks

- The Supabase packages resolved and installed successfully (`@supabase/ssr` 0.12.7; `@supabase/supabase-js` 2.121.0).
- `pnpm run lint` passed after implementing auth/dashboard files.
- `pnpm run build` passed after fixing one TypeScript mismatch in the SSR proxy callback. Next's Cache Components also required request-time auth work to be nested under Suspense; the CRM routes now build as partial-prerendered routes.
- `pnpm run check` passed: ESLint passed and axe reported 0 violations/errors across the 29-route set, including `/crm`, `/crm/login`, `/crm/leads`, `/crm/contacts`, `/crm/programs`, `/crm/partnerships`, `/crm/inbox`, `/crm/tasks`, `/crm/followups`, and `/crm/applications` in the unconfigured local state.
- `pnpm run test` passed five unit tests for valid/invalid Meta webhook signatures, constant-time verification-token comparison, and 24-hour customer-service window boundaries.
- Repeated after the task-worktree RLS policy edits: the same five unit tests, ESLint, the 29-route axe audit (0 violations/errors), and `next build` all passed.

## Not tested

- Supabase authentication, staff roles, database persistence, RLS isolation, or migrations against a real project.
- Meta webhook signatures, duplicate processing, incoming messages, delivery-status events, sending, approved templates, personal notifications or retries.
- File upload/storage, reporting/export, scheduled follow-ups, or mobile workflows beyond static rendering.

## Integration test plan

1. Test unauthenticated redirect and session refresh; test inactive staff denial.
2. Test each role against allowed/denied rows in RLS, including cross-staff boundaries if the final assignment policy requires them.
3. Test lead/application duplicate and validation constraints, privacy consent and default-disabled public applications.
4. Test webhook signature acceptance/rejection using Meta fixtures, idempotency replay, event failure/retry and status callback persistence.
5. Test Cloud API sandbox send and actual delivery receipt without contacting real customers.
6. Test notification opt-in/opt-out, duplicate suppression, retry and no sensitive content.
7. Test mobile viewport, keyboard navigation and a11y on login, overview, inbox and forms.
8. Review production migration on a backup or disposable clone before authorized application; test rollback/restore.

