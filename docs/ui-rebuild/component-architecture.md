# UI component architecture

## Current frontend

`apps/web` is a standalone Next.js App Router project using React, TypeScript, Tailwind CSS, local fonts, and static TypeScript content modules. Shared presentation components live under `apps/web/app/components/`; route pages live under `apps/web/app/`. Layout metadata, sitemap, robots rules, and Open Graph image generation are present. There is no admin dashboard or CMS to integrate.

## Existing reusable pieces

- `Container`, `Section`, `Heading`, `Button`, `Card`, `Notice`, and `StatusBadge` provide layout and presentation primitives.
- `Header` and `Footer` define the shared shell.
- `lib/content/programmes.ts` and `countries.ts` are static content data, not database models. Country entries explicitly do not prove country operations.
- `lib/metadata.ts` and route metadata provide page titles/descriptions.
- `lib/paypal.ts` and `/api/paypal/create` provide the server-side PayPal Orders API integration; credentials remain server-side.

## Proposed shell grouping

- **Our work:** About, Programmes, Impact, Regions.
- **Knowledge:** Resources, Training, News.
- **Connect:** Get Involved, Partnerships, Products, Giveaway, Contact.
- **Support:** Donate.

These are navigation groups, not claims that every capability implied by their labels has a workflow. The resource page must continue stating that the library is in development. Contact remains a link to public channels, not a form submission service.

## Future platform boundary

CMS-managed pages, media records, consent/rights, editorial workflow, language variants, regional targeting, analytics, applications, and private files require an authenticated backend, database, APIs, storage, authorization, and operational ownership. None is present in this repository. Avoid client-only mock admin screens or invented success states. A later integration must use an approved shared backend or a separately authorized backend design after its real availability is established.
