# CRM implementation status

Updated: 2026-12-23

## Implemented in this repository

- Installed `@supabase/ssr` and `@supabase/supabase-js` for cookie-backed, request-scoped Supabase integration.
- Added `proxy.ts` session refresh restricted to `/crm/*`.
- Added invite-only email/password sign-in and sign-out server actions. No public registration or hardcoded staff account exists.
- Added `/crm` staff gate using verified Supabase claims plus an active `crm_profiles` row.
- Added a dashboard that reads exact database counts for lead totals/stages, pending/approved applications, active partnerships, outstanding follow-ups, and WhatsApp directions; errors are shown without substitute values.
- Added a staff-only leads list and intake form. The form uses server validation, possible-duplicate review and a database function that atomically creates the contact, lead and initial activity record.
- Added a staff-only contacts directory with bounded search, explicit consent state and source display.
- Added program record listing and role-limited program creation; dates and lengths are validated on the server.
- Added authenticated staff task creation/status updates and follow-up creation/completion, with ownership defaults and data-backed lists. These records do not trigger automated messages.
- Added a role-limited partnership relationship register with contact selection and status management; records explicitly distinguish inquiry/status from public approval.
- Added an application review view for actual database records, with role-limited status changes, missing-document tracking, internal notes and an atomic review/activity function.
- Added the Meta WhatsApp webhook verification route, raw-body HMAC validation, phone-number ID check, idempotent inbound message ingestion, delivery-status updates and minimal event ledger writes. It returns unavailable until all owner-supplied server credentials are configured.
- Added a mobile-responsive shared WhatsApp inbox and an authenticated server-side text reply action that enforces the 24-hour customer-service window, checks configured official phone-number ID and records provider message IDs/status after Meta accepts a message. It remains unavailable without real project/Meta configuration.
- Added an additive `crm_` PostgreSQL schema with profile, contact, program, lead, application, partnership, conversation, message/status, task/follow-up, activity, notification, preference, webhook-idempotency and settings tables, indexes, grants, constraints and RLS policies.
- Public application setting defaults to disabled. No anon insert policy is created.

## Not yet implemented or verified

- Supabase project is not identified in repository config; Supabase URL and publishable key are absent from the primary Vercel project and local environment variable names. The migration has not been applied.
- Staff identities/roles have not been provisioned; no user can access the dashboard until an authorized administrator configures Supabase Auth and the staff profile.
- Lead creation/list and duplicate detection are implemented, but search/filter/sort, assignments, internal notes, status updates and lead history are incomplete. Application review is implemented, but applicant intake and assignment remain incomplete. Program list/create, partnership register and task/follow-up records are implemented; program assignment, staff management, exports, automation and reports remain incomplete.
- Meta app, webhook subscription, phone-number ID, token, app secret, template approvals, existing number ownership and personal-recipient opt-in are not verified. The signed webhook and authenticated outbound text action are code-complete locally but not configured or integration-tested. Personal notifications are not implemented.
- No integration or end-to-end CRM tests have run against Supabase or Meta.
- No CRM production deployment has been made or verified.

## Acceptance checklist

| Requirement | Evidence required | State |
|---|---|---|
| CRM integrated in existing project | app routes and connected backend | Partial: routes and SSR adapter exist, backend absent |
| Existing website remains functional | existing route/build/a11y checks | Build passed; 29-route axe audit reports zero violations/errors |
| Authentication and role permissions work | Supabase auth tests and RLS tests | Not verified; external config missing |
| Leads persist in existing Supabase | authenticated create/read/update integration test | Code path implemented; integration test pending project config |
| Applications can be managed | applicant + staff workflow integration test | Staff review code implemented; applicant intake and integration test pending |
| Official WhatsApp identity remains protected | Meta account evidence and no migration activity | No Meta API was called; no config found |
| Incoming webhook works | signature, idempotency, persistence and retry tests | Implemented locally; not configured or integration-tested |
| CRM replies send from official number | authorized sandbox/live delivery receipt | Implemented locally; not configured or integration-tested |
| Personal notifications work after opt-in | approved sender/template and delivery evidence | Not implemented/configured |
| Message/notification status recorded | provider callback and DB integration tests | Schema only |
| Dashboard works on mobile | browser viewport/accessibility checks | UI exists; full QA pending |
| Security policies implemented | migration review and live RLS tests | Draft only; not applied |
| Tests pass | repeatable unit/integration/e2e run | Lint/build, five local webhook-policy unit tests and 29-route a11y pass; CRM database/provider tests unavailable |
| Deployment instructions complete | operator runbook with rollback/config | Draft in progress |

