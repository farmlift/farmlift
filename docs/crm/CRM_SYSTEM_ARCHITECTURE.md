# CRM and stakeholder management architecture

Status: **partially implemented locally; database and external integrations are not connected**. Current route and schema status is recorded in `docs/IMPLEMENTATION_STATUS.md` and `docs/PROJECT_MASTER_PLAN.md`.

The app has invite-only Supabase SSR authentication plumbing, staff-gated dashboard, lead intake/list and application review code. The additive schema is a draft only. Do not present these as production workflows until the intended Supabase project, migration, staff profiles, RLS and data flows have been tested.

A future integrated CRM needs an approved shared backend and identity source. Keep stakeholder types distinct: farmers/applicants, customers, suppliers, institutional partners, sponsors/supporters, and public contacts. A contact or inquiry is not proof of a partnership, purchase, application, or eligibility decision.

Before implementation, confirm data controller/owner, access roles, purpose, minimum fields, consent, retention/deletion, attachments, audit, exports, backups, and integration APIs. See `docs/integration/OUTSTANDING_REQUIREMENTS.md`.
