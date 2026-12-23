# CRM deployment guide

Updated: 2026-12-23

## Current state

The CRM code is local scaffolding in `apps/web`; no Supabase project is identified and it is not ready to deploy as a working CRM. Keep the existing website deployment separate until all configuration and test gates below pass.

## Required setup

1. Confirm the owner-controlled Supabase project URL and that it is the existing approved project.
2. Confirm database owner, schema contents, backup/restore, migration path and role provisioning.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to local and Vercel environments. The publishable key is designed for client access but remains constrained by RLS. Do not set a service-role key for the browser.
4. Inspect `apps/web/supabase/migrations/202612230001_crm_core.sql` against the actual project; run on a disposable clone first. Confirm extensions schema and permissions.
5. Configure Supabase Auth sign-in/password recovery and turn off public signup. Provision the first authorized CRM profile out-of-band by a database administrator, then verify RLS.
6. Implement and test lead/application modules before collecting public applicant data.
7. Configure Meta Cloud API separately in a sandbox/test app, verify signed callbacks and delivery, then obtain approvals before production sender use.
8. Deploy a preview and test staff login, authorization, persistence, private data handling, mobile UI and recovery.
9. Deploy production only after migration owner approval, tested backup/rollback and all acceptance checks pass.

## Rollback

No CRM database migration has been run. A code rollback can revert only the CRM-specific application changes and package entries. After a future migration, do not drop tables or delete records as a rollback shortcut; use a reviewed additive correction or restore from a verified backup.

## Secrets

Never commit `.env.local`, Supabase secret/service-role keys, Meta app secrets, system-user tokens, webhook secrets or recipient numbers. Keep Meta API calls server-side and redact secrets from logs.

