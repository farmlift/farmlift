# Content audit

Date: 2026-12-15. Source inventory: `CONTENT_DISCOVERY_INVENTORY.csv`; exact content resides in the listed route files.

## Findings

- The site has distinct static pages for organisation, focus areas, geographic references, products, support, contact, news, and resources.
- The most important product gap is not missing prose: resources, impact, and contact are explicit limited-state pages because the corresponding backend/data isn't present.
- Several routes are static content rather than CMS-managed items. There is no revision history or editorial approval workflow.
- There are no approved Farm Lift photography/video assets in `apps/web/public/`; the current homepage art is a CSS illustration.
- The regions list is explicitly geographic reference only. It should not be used to imply active country operations.
- Avoid copy changes that convert focus areas into promises of current service, application availability, delivery, partnerships, or outcomes.

## Changes made in this task

- Homepage now leads with the owner's brand line and links to existing programme, contact, resources, and donate routes.
- Main navigation is grouped by visitor intent and responsive presentation.
- About copy now includes agricultural technology/resources while retaining a boundary against unverified outcomes.
- Footer uses the same brand line.

## Content still needed from verified records

Specific farm-support eligibility and application details; approved guides and prices; verified impact data; story consent/attribution; actual partner names/permissions; current event timing; rights-cleared images and captions; target markets and languages. Until these records exist, do not fill the pages with assumed details.
