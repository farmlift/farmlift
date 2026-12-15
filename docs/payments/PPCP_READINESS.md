# PayPal Complete Payments readiness assessment

Status: **NOT IMPLEMENTED / merchant eligibility NOT TESTED** (2026-12-15).

## Current checkout

The existing application uses server-side PayPal Orders API create/capture code with sandbox/live environment selection. The donate page handles one-time USD contributions. This checkout task did not create an order, capture funds, or call the live PayPal account.

## Current PayPal JavaScript SDK v6 documentation

The current PayPal v6 setup guide describes loading `https://www.paypal.com/web-sdk/v6/core`, creating an SDK instance with a server-generated browser-safe client token, selecting components, checking `findEligibleMethods`, and wiring payment sessions. It lists PayPal/Pay Later, Venmo, Google Pay, Apple Pay, Fastlane, and cards as supported areas. Method eligibility depends on transaction and merchant context. See [Set up JavaScript SDK v6](https://developer.paypal.com/sdk/js/set-up/), [SDK v6 reference](https://developer.paypal.com/sdk/js/reference/), and [Upgrade to JavaScript SDK v6](https://developer.paypal.com/v5-v6).

The pasted packet's suggestion to load a public client ID directly for v6 is not aligned with the current setup documentation, which calls for a server-generated browser-safe client token. The repository does not currently implement that token endpoint or SDK v6 client integration. The packet also lists ACH and per-method session APIs; these were not confirmed in the referenced current setup page and must not be assumed.

## Safe next implementation stage

1. Confirm current official product/API documentation for each requested method and required merchant onboarding.
2. Add a server-only client-token endpoint only after confirming the current PayPal token API and safe configuration.
3. Verify method eligibility in Sandbox first using the SDK's runtime eligibility result; keep unavailable methods hidden.
4. Preserve the current one-time PayPal checkout as a fallback.
5. Verify approval, capture, errors, cancellation, idempotency, and accessibility in Sandbox before considering a live release.
6. Do not claim expanded-checkout approval from a basic OAuth token check or a created order.

No credentials, tokens, environment values, or account identifiers belong in this document. No payment method is claimed eligible here.
