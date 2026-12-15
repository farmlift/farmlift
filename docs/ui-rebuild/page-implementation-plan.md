# Page implementation plan and status

## Existing public routes

The App Router currently includes `/`, `/about`, `/contact`, `/donate`, `/donate/return`, `/donate/cancel`, `/giveaway`, `/get-involved`, `/impact`, `/news`, `/partnerships`, `/products`, `/programmes`, `/programmes/[slug]`, `/regions`, `/regions/[slug]`, `/resources`, and `/training`, plus robots, sitemap, and API routes.

## Implemented now

- Keep existing static routes and shared design primitives.
- Improve global navigation grouping using actual route destinations.
- Keep existing non-operational boundaries visible for resources and impact.
- Maintain working donate and product inquiry destinations.

## Not implementable from this checkout

| Requested experience | Current state | Needed before a real implementation |
| --- | --- | --- |
| Farm-support application | No page workflow, API, auth, or database | Approved application requirements, backend, privacy/retention policy |
| Guide catalogue and secure downloads | No catalogue or storage; resources page says library is in development | Approved publications, rights, catalog data, private file service, checkout decision |
| Farmer stories and impact metrics | No verified story or impact records | Consent, source records, review and publication process |
| Newsletter signup | No endpoint or mailing integration | Consent text, provider, API credentials and unsubscribe process |
| CMS/admin | None in repository | Actual backend/database, identity, roles, backup, audit, deployment plan |
| PPCP expanded checkout | Current payment path is Orders API; eligibility and SDK capability not verified in this task | Official current PayPal SDK/API documentation, merchant eligibility, sandbox test plan and account feature status |

Do not add placeholder pages that imply these systems accept submissions or deliver files.
