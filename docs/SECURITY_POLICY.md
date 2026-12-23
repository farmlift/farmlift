# CRM security policy

Updated: 2026-12-23

- The public website is kept separate from authenticated staff routes under `/crm`.
- Supabase session cookies are request-scoped and refreshed only on `/crm/*`. Server authorization verifies signed claims and an active `crm_profiles` row.
- Database RLS is mandatory; UI hiding is not authorization. The migration uses role-checking database functions, explicit grants and a server-only webhook event table.
- Public signup and public CRM table access are disabled. Public applications remain disabled until their privacy notice, consent text, retention, owner approval and server-side persistence path are implemented.
- No service-role key is included in the browser or current CRM code.
- Unknown communication consent is not opt-in. Personal notification recipients require a recorded opt-in and supported sender/template.
- Attachments must later use private storage, generated object keys, size/MIME/signature checks, malware controls, access audit and retention rules. Static `public/` storage is prohibited for applicant documents.
- Exports, staff role changes and application decisions require appropriate role authorization and audit trail.
- Keep webhook payloads minimal; do not retain access tokens or raw secrets in logs.
- Apply schema only after verifying the actual Supabase project, database owner, backups and migration process. No live migration is currently applied.

