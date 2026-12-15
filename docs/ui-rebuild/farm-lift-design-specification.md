# Farm Lift design specification

## Positioning

Farm Lift International is a corporate LLC based in Blaine, Minnesota. Current approved site copy describes work with small and family farms in the United States and across East Africa, with focus on farmer support and training, agricultural resources, seed and equipment access, food security, sustainable farming, and farm livelihoods. The product page describes Mateera watermelon seeds and says product sales help fund small-farm support. Do not imply delivery volumes, active applications, proven outcomes, or country-level operations without supporting records.

Brand line: **Farms feed us. We lift them.**

## Audience paths supported today

| Visitor intent | Existing destination | What the route supports |
| --- | --- | --- |
| Understand Farm Lift | `/about` | Organisational information |
| Explore focus areas | `/programmes` | Static programme descriptions |
| Read available resources | `/resources` | Honest library-in-development state |
| Ask about training or support | `/contact` | Public social contact links; no submission form |
| Support Farm Lift | `/donate` | One-time USD PayPal checkout, environment-dependent |
| Ask about products | `/products` | Product information and Instagram inquiry link |
| Read impact information | `/impact` | Honest reporting-framework-in-development state |

There is no farm-support application, searchable guide catalogue, newsletter signup, partner directory, or farmer-story archive. Do not label links or buttons as if those services exist.

## Visual system

- Preserve forest green, warm ivory, restrained gold, dark text, local Geist fonts, and the existing CSS token system in `apps/web/app/globals.css`.
- Keep readable measure, generous section spacing, consistent type scale, visible keyboard focus, and high contrast.
- Use image-led layouts only when licensed, provenance-known Farm Lift media is available. Current `apps/web/public/` contains framework utility SVGs only; current homepage art is CSS illustration, not photography.
- Do not use borrowed Islamic Relief marks, copy, or imagery.
- Use responsive content widths and let cards collapse naturally to one column on narrow screens.

## Interface behavior

- Global menus group only routes that exist.
- Mobile navigation remains operable by keyboard and touch and marks the active route.
- Donation interface must preserve the live/sandbox labels and LLC/not-tax-deductible disclosure present in the current page.
- Unavailable services should have clear explanatory text and a real alternative route, such as Contact.
- No fake submit confirmations, payment confirmations, newsletter states, or application state.

## Content standards

Use plain, specific language. Respect farmers as knowledgeable contributors. Thank contributors where supported. Separate what is observed, what a source record says, and what remains unknown. Never infer identity, location, activity, partnership, outcome, or equipment delivery from an image alone.
