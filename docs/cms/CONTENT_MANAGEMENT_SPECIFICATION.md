# Content management specification (proposed, not implemented)

This specification captures the requested integrated publishing behavior. The repository has no existing CMS/backend; this is not a working administration feature.

## Content lifecycle

Idea → source/research → draft → editorial edit → fact check → specialist and rights review → SEO/geographic review → approval → scheduled/publication → maintenance. Each transition requires an authenticated role, timestamp, immutable audit record, and explicit publication permission. Passing automated checks must not auto-publish.

## Managed record types

Pages, news, programmes, guides, regions, stories, media, navigation, settings, SEO metadata, source citations, language variants, and publishing revisions. Store structured fields and relationships, not HTML as the only source of truth. Use a public projection that exposes only approved and published content.

## Required controls

Role-based permissions, MFA/identity integration, CSRF protection, server validation, upload signature/size checks, private media storage, rights and consent records, revision history, review locks, scheduled publication, rollback, backups, and retention/deletion rules.

## Not yet selectable

No database, auth service, hosting, identity provider, or API is connected in this repository. Select and integrate those only after verifying the existing Farm Lift service and migration ownership; do not create a disconnected CMS.
