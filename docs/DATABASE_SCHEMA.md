# CRM database schema status

Updated: 2026-12-23

The current additive CRM migration is `apps/web/supabase/migrations/202612230001_crm_core.sql`. It defines role/profile, contacts, programs, leads/assignments, applications, partnerships, conversations/messages/statuses, tasks/follow-ups, activities, notifications/preferences, webhook event ledger and settings tables.

The migration is a draft only. No Supabase project was identified or connected, and no migration has been applied. It must be checked against the existing project, extension/schema privileges, backup and restore process before use. The CRM tables use a `crm_` prefix and do not alter existing business tables.

## Key integrity controls

- UUID primary keys and foreign keys protect relationships; records use archive timestamps where applicable.
- Contacts require a contact method and have a partial active-email uniqueness index.
- WhatsApp provider message IDs are unique. Message status callbacks are recorded separately and webhook events have provider/event uniqueness.
- Public application creation is disabled by a setting defaulting to false; no anonymous insert policy is granted.
- RLS is enabled on all CRM tables. Staff access is checked through active profiles and role helpers.
- Service-role webhook procedures are explicitly unavailable to `anon` and `authenticated`; the webhook service credential is server-only.
- Notification preferences require explicit recipient and opt-in metadata before WhatsApp notification delivery can be enabled.

## Validation still required

Review and apply on a disposable copy of the existing Supabase project; execute role-based RLS tests, concurrent webhook replay tests, migration/rollback checks and backup restore. No such database evidence is currently available.
