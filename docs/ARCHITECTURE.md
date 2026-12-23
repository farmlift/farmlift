# FarmLift application architecture

Updated: 2026-12-23

## Existing application

`apps/web` is the existing Next.js App Router site. Public routes remain content-led. The staff CRM lives under `/crm` and uses request-scoped Supabase SSR clients; no public signup is exposed. The existing PayPal route and payment configuration are kept outside CRM code paths.

## CRM boundaries

- Authenticated staff routes verify Supabase claims, then require an active `crm_profiles` row. PostgreSQL RLS remains the data-access boundary.
- CRM records are additive tables prefixed `crm_`; the SQL migration is not applied and has not been compared to the owner’s live Supabase schema.
- Public applications default to disabled. Lead creation and application review require staff auth.
- WhatsApp webhook requests are authenticated using Meta’s raw-body HMAC signature before JSON parsing. The endpoint writes through server-only functions and the service key is never used in browser code.
- Replies are initiated by authenticated communications staff through the official configured phone-number ID. Personal WhatsApp Web automation is not used.

## Current functional scope

Local app code includes staff login, overview counts, leads, contacts, program records, application review, WhatsApp webhook ingestion and an inbox/reply path. External service credentials, database migration and provider delivery remain unverified. See `IMPLEMENTATION_STATUS.md` and `WHATSAPP_INTEGRATION.md`.

## Deployment boundary

Do not publish CRM code as an operational system until the approved existing Supabase project is identified, migration is reviewed on a disposable copy, staff roles are provisioned, Meta callback/sender are verified, RLS and integration tests pass, and recovery is documented. Public website deployment must not imply CRM or WhatsApp readiness.
