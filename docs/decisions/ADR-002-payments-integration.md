# ADR-002 — NardoPay Payments Integration

> **Superseded (2026-12-14):** The NardoPay adapter and `/api/payments/create` integration described below were removed. The endpoint now returns HTTP 410. Current implementation status is documented in [ARCHITECTURE.md](../../ARCHITECTURE.md) and [KNOWN_ISSUES.md](../../KNOWN_ISSUES.md); PayPal is sandbox-only and its end-to-end flow remains unverified.

- **Status:** Accepted
- **Date:** 2026-12-07

## Context

Farm Lift International requires donation capabilities on its public website. The NardoPay API provides payment link creation. The master command prohibits client-side exposure of API keys and fake functional forms.

## Decision

Integrate NardoPay server-side only, using an adapter pattern:

1. The NardoPay API key lives exclusively in `.env.local` (gitignored, never committed).
2. The browser never sees the key. It calls our own server route `/api/payments/create`.
3. `apps/web/lib/nardopay.ts` is the single file that references `NARDOPAY_API_KEY` and knows NardoPay's specifics (endpoint, auth header, payload).
4. Until official NardoPay documentation is supplied, `nardopay.ts` returns `{ ok: false, error: "NardoPay not configured" }` when the key is missing, and throws a clear error when present but unimplemented. No endpoint, header, or payload is invented.
5. The Donate and Training pages show visibly disabled buttons with an honest notice until the adapter is implemented.
6. Test-before-live: no live mode until test checkout is verified with NardoPay test credentials.

## Consequences

- Payments cannot go live until NardoPay documentation is received and `lib/nardopay.ts` is completed.
- The adapter is isolated — filling it in requires changing one file only.
- No API key can leak to the client bundle.
- All payment validation happens server-side.
