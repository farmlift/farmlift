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

## Remaining implementation

Webhook verification/processing, message APIs, inbox, status callbacks, retries/queue worker, template handling and end-to-end tests are not yet implemented. No live status should be shown until a supported Meta test sender and recipient verify each step.

