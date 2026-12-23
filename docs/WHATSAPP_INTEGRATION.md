# WhatsApp integration status and design

Updated: 2026-12-23

## Safety boundary

The requested business number is recorded in the owner prompt as `+1 555-937-0083`. This repository contains no Meta/WhatsApp API implementation or credentials, and the number's ownership/configuration was not verified. No registration, migration, deregistration, message send, or webhook request has been attempted. Preserve the number and reuse the existing Meta connection only after the owner supplies the actual app/WABA/phone-number identifiers and authorized configuration.

## Required production configuration

- Meta Business App ID and app secret (server only).
- WhatsApp Business Account ID and phone-number ID for the existing sender.
- A current system-user access token stored only as a server secret.
- Webhook verify token and raw-body signature verification against the app secret.
- Webhook subscription for messages and statuses.
- Approved templates for out-of-window notifications and any personal administrator alert.
- Explicit recipient opt-in, recipient number, purpose, withdrawal path, and retention period.
- A verified callback URL and secure replay/idempotency handling.

These are requirements, not values or configuration currently present.

## Event and messaging rules

1. Verify `X-Hub-Signature-256` against the untouched request body before parsing.
2. Persist a minimal provider event ID before processing and enforce uniqueness to prevent duplicate work.
3. Record inbound messages and delivery-status updates; a successful Graph API request means submitted, not delivered.
4. Send customer-facing replies from the official business sender only through the authorized CRM inbox.
5. Do not create unofficial WhatsApp Web/browser automation or synchronize an ordinary personal account.
6. Route administrator alerts through an officially supported channel and approved template where required. Keep the separate personal recipient and consent state in CRM settings/preferences, never as the official sender.
7. Never include application documents, secrets, or excessive personal data in alerts.

## Implemented webhook path

- `GET /api/webhooks/whatsapp` validates Meta's `hub.mode`, `hub.verify_token`, and challenge.
- `POST /api/webhooks/whatsapp` checks `X-Hub-Signature-256` against the exact raw request body with `META_APP_SECRET`, limits payload size, rejects other phone-number IDs, persists inbound messages and delivery updates through service-only SQL functions, records minimal webhook event metadata and returns 5xx on persistence failures so Meta can retry.
- Message IDs are idempotent in `crm_messages`; status records use provider status/timestamp uniqueness. Raw payloads and customer content are not placed in webhook logs.
- Media messages retain provider media ID and type only. Download, malware checks and private object storage are not yet implemented.
- The webhook never sends messages. Outbound replies use a separate authenticated CRM action; both are unavailable until owner-controlled credentials and an approved Meta connection are configured.
- `/crm/inbox` lists persisted open conversations, recent message history and provider delivery state. Authorized communications roles can send free-form text only when the latest inbound customer message is within 24 hours. The action verifies the existing conversation's phone-number ID equals the configured official sender ID and never sends from a personal account. Provider acceptance is shown as pending delivery until a callback arrives.

Meta documents webhook verification via a GET challenge and recommends validating the SHA-256 request signature; it retries unacknowledged event notifications for a period. The endpoint follows that signature and retry model ([Meta Webhooks](https://developers.facebook.com/docs/graph-api/webhooks/getting-started/)). Outbound WhatsApp messages use the Cloud API `/{PHONE_NUMBER_ID}/messages` endpoint ([WhatsApp Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview)); the local authenticated CRM action implements this provider call but has not been configured or integration-tested.

