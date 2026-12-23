# Farm Lift PostgreSQL database — data dictionary and entity map

> **Status: MIXED.** The website/product schema below remains a proposal. A separate, additive CRM schema draft now exists at `apps/web/supabase/migrations/202612230001_crm_core.sql`; it has not been applied or tested against a live Supabase database.
> This document describes an intended database design and data dictionary.
> As inspected on 2026-12-12, no migrations, seed data, database instance,
> or storage adapter described here exists in this repository. Treat every
> table, column, and workflow below as a design proposal pending
> implementation and verification.

## Database rules

- UUID primary keys are generated server-side using PostgreSQL `gen_random_uuid()`.
- Money is stored as integer minor units (USD cents in the initial guide catalogue) plus ISO currency. Never use floating point for payment arithmetic.
- **Proposed** authoritative schema location: `db/migrations/001_initial_schema.sql`;
**proposed** seed data location: `db/seeds/001_initial_data.sql`. As of
2026-12-12 these files do not exist in this repository; the paths describe
intended structure only.
- `ON DELETE` policies are conservative for financial, campaign and beneficiary evidence. Use archive/status fields rather than deleting business history.
- User-submitted personal data and documents are private. Public endpoints expose no application records, payment rows, admin users, or attachments.

## Core relationship map

```text
admin_users ─────────────── audit_logs
     │                         │
     ├── campaigns              └── admin action metadata
     │      │
     │      └── applications ─── application_attachments
     │              │
     │              └──────── beneficiaries ── programmes ── impact_metrics
     │
     ├── content_pages / site_settings
     └── programme_expenses / data_subject_requests

 guide_categories ── guides ── guide_bundle_items ── guide_bundles
                         │
                         └── order_items ── orders ── payments
                                      │            │
                                      │            └── customer/email snapshots
                                      └── download_entitlements

 partners     partnership_inquiries
 donors       donations ── donation_allocations ── programmes
 contact_messages       newsletter_subscribers
 email_jobs             app_sessions
```

## Table catalogue

| Table | Purpose | Important rules |
|---|---|---|
| `admin_users` | Staff access | Unique email, bcrypt hash, role, active flag; no public registration |
| `app_sessions` | Admin browser sessions | PostgreSQL-backed sessions; HttpOnly/SameSite cookie |
| `campaigns` | Campaign setup and public lifecycle | `draft` default; opens only after official rules, eligibility, selection, prize and logistics fields are complete |
| `applications` | Farmer programme entries | Unique human-readable reference; campaign FK; consent timestamp; status and reviewer trail |
| `application_attachments` | Private photos/documents | Generated key, detected MIME, byte size and SHA-256; never in static public folder |
| `programmes` | Programme portfolio | Draft/active/paused/completed lifecycle and country/region fields |
| `beneficiaries` | Verified assistance recipients | Programme FK; optional application FK; publicity consent separate from assistance |
| `impact_metrics` | Outcome indicators | Metric, unit, reporting period, evidence URL and independent `verified`/`published` controls |
| `guide_categories` | Shop regions | Core, Americas, Africa, Asia, Europe seed groups |
| `guides` | Digital products | Integer price, SKU, version, region, file key/hash and draft/active/archive state |
| `guide_bundles` | Product packs | Own price/status; bundle membership is separate in `guide_bundle_items` |
| `guide_bundle_items` | Bundle membership | Composite PK prevents duplicate guide membership in one bundle |
| `orders` | Customer purchase records | Server-created total, immutable order number, currency, payment state and provider checkout ID |
| `order_items` | Order snapshots | Title/price snapshot so later catalogue edits do not rewrite historical orders |
| `payments` | Provider transaction evidence | Unique provider transaction/event IDs; webhook payload is reduced to a minimal reference record |
| `download_entitlements` | PDF access | Hash of opaque token, expiry, max uses, count and revocation timestamp |
| `partners` | Approved partner directory | Verified flag; public display should require explicit approval and consent |
| `partnership_inquiries` | Inbound partnership leads | Private contact details and review status |
| `contact_messages` | Contact form intake | Private and retention-controlled |
| `newsletter_subscribers` | Opt-in list | Consent timestamp and unsubscribe timestamp |
| `content_pages` | CMS-ready page records | Draft/published/archive, slug and SEO description |
| `site_settings` | Small configuration store | JSON values; explicit public/private flag |
| `donors` | Donor identities | Optional data; minimise and retain only what is needed |
| `donations` | Donation ledger | Confirmed only on trusted provider event/reconciliation; current external PayPal link is not connected to it |
| `donation_allocations` | Designated donation allocations | Donation/programme relationship with amount and currency |
| `programme_expenses` | Programme cost records | Approval workflow, receipt key, date and amount |
| `data_subject_requests` | Privacy request workflow | Access/correction/deletion/export and operational due date |
| `audit_logs` | Admin/system history | Actor/action/entity/minimal metadata and timestamps |
| `email_jobs` | Transactional outbox | Durable queued/sent/failed status and retry schedule |
| `schema_migrations` | Migration history | One ledger row per applied migration |

## Key integrity and workflow invariants

1. Applications require a campaign that is `open`, published, within its opening/closing timestamps, and the deployment flag `PUBLIC_APPLICATIONS_ENABLED=true`.
2. Application references are generated on the server. The form cannot choose its own ID or review state.
3. Each application photo is checked by file signature and saved with a generated UUID name; original filename is treated only as display metadata.
4. Public guide listing does not mean a product is sellable. A guide must be `active` and have a PDF storage key to be `available_for_purchase`.
5. Client prices are ignored. The API reads current prices and active bundle membership from PostgreSQL and calculates order totals in integer cents.
6. A guide order is `pending_payment` until a signed payment-provider webhook proves payment. A return URL is never payment evidence.
7. Provider event IDs and transaction IDs are unique to prevent webhook replay/double processing.
8. Download token raw values are emailed once; only SHA-256 token hashes are stored in the database. Tokens expire after 14 days and are limited to five downloads in the starter implementation.
9. Application attachment and guide PDF routes are private. The public static server must never serve `private-data/`.
10. Campaign, guide, donor, beneficiary and impact publication states are separate from existence in the database.
11. Donor/donation tables do not mean donations made through the original external PayPal URL are automatically captured. Configure a verified provider webhook or reconciliation process before using the ledger.
12. Money and public impact statements must be reconciled against trusted provider records and evidence; never infer them from UI activity.

## Production storage design

The **planned** local storage adapter is intended to use a private
filesystem directory for development. No such adapter has been delivered
in this repository as inspected on 2026-12-12. For production, replace it with a private object-storage adapter (S3-compatible or managed cloud object storage), signed short-lived administrative reads, malware scanning, encryption at rest, lifecycle/retention rules and restore-tested encrypted backups. Persist opaque object keys in `storage_key`/`file_storage_key`; never persist a public URL as the access control mechanism.
