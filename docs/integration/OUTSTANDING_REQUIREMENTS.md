# Outstanding integration requirements

No claim of a unified CMS/backend integration is made. The requirements below are unresolved inputs, not work already done.

1. Locate and authenticate against the real backend/database and admin identity system.
2. Confirm schema ownership, backups, migration and rollback process.
3. Approve roles, editorial workflow, consent, retention, and media rights.
4. Supply verified guide records/media and determine commerce/private delivery requirements.
5. Configure search analytics only with authorized account access.
6. Confirm PayPal v6 product availability and merchant method eligibility in Sandbox.
7. Build integration tests against actual services before release.

The CMS and website integration is blocked on items 1–3. Guide commerce is blocked on item 4. Analytics reporting is blocked on item 5. Expanded PayPal checkout is blocked on item 6 and the Sandbox validation sequence in `docs/payments/PPCP_READINESS.md`.
