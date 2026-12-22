# Farm Lift project defect register

Audit baseline: 2026-12-22. Scope: `apps/web` institutional site, `farmlift-site` applicant forms/API, repository documentation, and the provided image archive. This register distinguishes confirmed code findings from organizational facts that still need an owner or specialist source.

| ID | Priority | Finding | Action / status |
|---|---|---|---|
| FL-001 | High | The earlier giveaway notice listed December 21 without a year or confirmed event state. | The branch giveaway page now says the year and outcome are unconfirmed and does not describe the event as past, completed, or upcoming. Owner input is still needed to publish a date or outcome. |
| FL-002 | High | About page does not identify the founder. | Add the supplied verified fact that Alice Massey founded Farm Lift; no biography or photo is inferred. |
| FL-003 | Medium | Six programme pages contain only short descriptions and focus lists. | Add objectives, intended audiences, focus approaches, and contact pathways, while labeling them as focus areas rather than active services. |
| FL-004 | Medium | Resources page offers no usable resources. | Add a curated set of primary-source agricultural learning links with clear authorship and safety boundaries. |
| FL-005 | Medium | Training page repeats four generic descriptions and gives no learning structure or availability note. | Add a topic-based outline and clarify that current availability must be confirmed. |
| FL-006 | Medium | Impact page has no method or reporting structure. | Explain outputs, outcomes, evidence, consent, review, and publication without inventing metrics. |
| FL-007 | Medium | Contact page lacks a visible direct email path. | Publish the documented Farm Lift contact email and a clear inquiry pathway. |
| FL-008 | Medium | Site copy uses broad present-tense operating claims across the United States and East Africa, while country pages say they are geographic references only. | Reconcile copy so geographic focus is not mistaken for verified local operations. |
| FL-009 | Medium | Homepage and news repeat an unconfirmed product-support claim and stale event details. | Retain only sourced product facts and label sales/support language as an organization statement; remove stale event promotion. |
| FL-010 | Medium | Search's streamed HTML includes a temporary loading fallback, which can appear in raw page extraction. | Live browser search form tested with “training”; it returned five results. Local UI review confirmed results and a truthful no-result state. |
| FL-011 | Medium | Sitemap/robots default to placeholder `farmlift.org`, while layout metadata defaults to `farmlift.vercel.app`. | Align defaults to the documented live Vercel URL and preserve `NEXT_PUBLIC_SITE_URL` override. |
| FL-012 | Medium | The archive JPGs have generic/hash names and varied subjects, so unsuitable captions or Farm Lift activity claims could mislead. | Owner supplied an explicit project ownership/authorized-control declaration. Publish the 64 unique JPGs in a captioned illustration library, grouped by visible subject; do not present them as Farm Lift operations or identify people/places. |
| FL-013 | Low | Donate Suspense fallback says donations are unavailable while configured payment controls may render after resolution. | Replace fallback with a neutral loading message. |
| FL-014 | High | No CMS, database, authentication, administration app, donor ledger, application workflow, or product checkout is implemented in the repository. | Document as an architectural limitation and roadmap item; do not imply these systems exist. |
| FL-015 | High | PayPal has no webhook verification, donation ledger, automatic reconciliation, refund, dispute, or recovery workflow. | Keep the payment limitation visible and require a separate backend design and payment owner review before claiming full financial operations. |
| FL-016 | High | `farmlift-site` email hardening depends on Vercel env configuration and public production access before live behavior can be confirmed. | Configured the `farmlift-brqt` Vercel project root to `farmlift-site/`; latest redeployment `dpl_6UVqdv97cVkPF2npp6oMmgsqZ7Ac` is ready. SSO protects non-custom domains and no custom domain is attached. The project has no env vars, including `RESEND_API_KEY`. Production promotion was rejected by Vercel MCP approval policy `never`; Gmail delivery is unverified. |
| FL-018 | Medium | Recruitment deployment documentation and its end-to-end script used an unverified, stale Vercel project host. | Updated the script default and deployment documentation to the observed `farmlift-brqt.vercel.app` project domain. Live script execution remains blocked by the project’s access protection and missing email configuration. |
| FL-019 | Low | The donation route's streamed SSR fallback said donations were not yet available even when live PayPal content was streamed into the response. | Live browser rendering showed only the live-payment notice and PayPal options. Changed the fallback to “Loading payment options…” to make the initial response clear without changing PayPal behavior. |
| FL-017 | Medium | An invalid verification invite returned a Resend configuration error first when the email key was absent, contradicting the documented 403 invite response. | Reordered invite validation ahead of the Resend configuration guard. A local handler smoke check now returns 403 for an invalid invite, 200 for the honeypot, and 500 for a real apply submission without the required Resend key. |

## Release blockers

- Configure `RESEND_API_KEY` and required invite/rate-limit settings in the intended applicant Vercel project; values must be entered in Vercel, never committed.
- Publish the applicant routes and the institutional resource pages after the Vercel production promotion gate is cleared; public applicant access also needs an approved public production domain/access configuration.
- Run the form verification script against the live recruitment deployment and confirm its real test email in Gmail; Gmail access is not connected here.
- Confirm event status, product claims, and country-level operating scope with the responsible Farm Lift owner before promoting them as current facts.
- Keep payment and administrative workflows described as unavailable until the required services and controls exist.
