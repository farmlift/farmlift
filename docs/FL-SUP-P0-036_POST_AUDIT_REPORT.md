# FL-SUP-P0-036 post-audit report

Audit date: 2026-12-22. Target: `https://farmlift.vercel.app/` and the current Farm Lift branch source.

## Phase A and D: donation status

- Live `GET /donate`: HTTP 200. The complete streamed response contains the Suspense fallback text “Donations are not yet available.” and, inside React's hidden streamed-content container, the `LIVE PAYMENT` notice and PayPal checkout.
- Headless browser check after streaming: the fallback is not visible; the page shows “LIVE PAYMENT”, the not-tax-deductible disclosure, one-time donation amount controls, and PayPal payment methods. After SDK initialization it reported “Available payment methods are shown below.” No contradictory payment status was visible.
- Finding: the public audit's raw HTML extraction mixed the temporary fallback with the streamed live content. The live rendered page did not show both messages at once.
- Source correction: changed the temporary Suspense text to “Loading payment options…”. The PayPal mode, client, and payment flow are unchanged. Production still serves the earlier version until an approved release is deployed.

## Phase B: search

- Live `GET /search`: HTTP 200. The streamed HTML contains a temporary “Loading search…” fallback and the actual server-rendered search form.
- Live browser interaction: submitted `training` through the search field; the page navigated to `/search?q=training` and displayed **5 results**.
- Local responsive UI review also verified search results and the no-results message. Search works; no functional defect was found.

## Phase C: robots and sitemap

Live `GET /robots.txt` returned HTTP 200:

```text
User-Agent: *
Allow: /

Sitemap: https://farmlift.vercel.app/sitemap.xml
```

Live `GET /sitemap.xml` returned HTTP 200 and listed **27 URLs**. Source files exist at `apps/web/app/robots.ts` and `apps/web/app/sitemap.ts`; the current branch source contains **31 entries**, including the three supplied guides and photo library. The production sitemap is therefore behind the current branch.

## Phase E: giveaway

No owner confirmation of year, occurrence, cancellation, winners, or outcome was found. The previous branch text asserted December 21, 2026 without owner confirmation. The branch page was corrected to say the original notice omitted the year and that date and event status remain unconfirmed. It does not claim that the date passed or that the event occurred. No outcome or winner was invented.

## Phase F: content expansions

The branch now gives each programme focus area a second explanatory sentence, while retaining the label that these are areas of focus and not proof of active local services. Training topics and partnership interests have also been expanded with practical scope and professional/availability caveats. No schedules, fees, partners, buyers, projects, or service commitments were added.

| Page | Updated scope |
|---|---|
| Programmes | Six focus summaries explain farmer priorities, reviewed learning, appropriate technology, locally informed sustainability, financial-planning limits, and market topics without promised sales. |
| Training | Four topics cover soil and water, crop production, poultry and livestock, and farm planning. The text refers to local specialist guidance and does not imply an available course or schedule. |
| Partnerships | Four categories describe possible inquiry areas. The page still says inquiries are not existing agreements and links to Contact. |

### Before and after copy

Programme summaries previously used one sentence each. Example before: “A focus on useful tools and technology that respond to real farm constraints.” The six current summaries are:

- **Farmer Empowerment & Training:** “A focus on practical knowledge, farmer voice, and access to support for small and family farms. Learning priorities should reflect questions farmers raise, including the perspectives of women in agriculture.”
- **Agricultural Education:** “A focus on accessible agricultural learning across crops, poultry, livestock, and farm management. Learning materials and demonstrations should use plain language and draw on reviewed guidance where available.”
- **Agricultural Innovation:** “A focus on useful tools and technology that respond to real farm constraints. Cost, safety, repair, training, and local availability matter when considering whether an option fits a farm task.”
- **Sustainable Agriculture & Climate Resilience:** “A focus on stewardship of soil, water, crops, livestock, and farm resources under changing conditions. Practices should be considered in light of local conditions and qualified guidance rather than treated as universal recommendations.”
- **Agricultural Finance & Economic Empowerment:** “A focus on farm planning, financial knowledge, and stronger agricultural livelihoods. Topics include costs, income, seasonal decisions, and risk; Farm Lift is not presented as a lender or financial adviser.”
- **Markets & Value Addition:** “A focus on market readiness, product quality, processing, and value-chain opportunities. Market information, storage, handling, and processing can be considered without promising a buyer or sale.”

Training topics also moved from single sentences to two-sentence descriptions:

- **Soil and water:** Before: “Soil observation, water use, and locally appropriate conservation choices.” After: “Soil observation, water use, and locally appropriate conservation choices. Learners can compare practices with local conditions and seek specialist advice where needed.”
- **Crop production:** Before: “Planning, crop care, harvest handling, and questions to take to a local adviser.” After: “Planning, crop care, and harvest handling. Learning can help farmers identify practical questions to take to a local adviser.”
- **Poultry and livestock:** Before: “Daily observation, safe handling, prevention, and when to seek veterinary help.” After: “Daily observation, safe handling, and prevention. Diagnosis and treatment decisions should be guided by a qualified local veterinarian.”
- **Farm planning:** Before: “Basic records, costs, seasonal decisions, and identifying resources a farm may need.” After: “Basic records, costs, seasonal decisions, and identifying resources a farm may need. Simple records can support farm decisions but do not replace advice from a qualified financial professional.”

Partnership interests moved from one sentence each to inquiry descriptions that also set limits:

- **Farmer learning:** Before: “Ideas related to practical agricultural learning and farmer-led priorities.” After: “Ideas related to practical agricultural learning and farmer-led priorities. Discussions may include training topics, demonstrations, or learning materials, subject to separate planning and confirmed availability.”
- **Resources and tools:** Before: “Exploring access to appropriate seeds, equipment, technology, and useful learning materials.” After: “Exploring access to appropriate seeds, equipment, technology, and useful learning materials. Any proposed offer or distribution would need review for local suitability, quality, logistics, and an agreed process.”
- **Sustainable agriculture:** Before: “Knowledge sharing related to soil, water, climate resilience, and farm livelihoods.” After: “Knowledge sharing related to soil, water, climate resilience, and farm livelihoods. Collaboration ideas should be grounded in local conditions and do not imply an existing project.”
- **Markets and value addition:** Before: “Exploring market information, processing, handling, and distribution questions.” After: “Exploring market information, processing, handling, and distribution questions. Inquiries may include US–East Africa collaboration but do not imply a buyer, shipment, or implementation agreement.”

## Other findings and limits

- Contact page source includes a direct `mailto:farmliftinternational@gmail.com` link and Instagram. There is no general website contact form or phone number. A mailto link depends on the visitor having a mail app configured; it is not server-side email delivery.
- The product page states that a current listing describes 8 oz (227 g) ready-to-eat watermelon seeds. It does not claim Africa origin, US processing, or shipping to all 50 states, and it has no cart or checkout. Availability, price, shipping, ingredients, and dietary details are explicitly referred back to Farm Lift for confirmation.
- Three supplied agricultural guides and the archive photo library are implemented in the branch. They are not in the currently serving production sitemap because production is on an older commit.
- No live database, database migrations, admin panel, authentication system, or CMS implementation was found. Repository planning documents do not make these systems operational.
- News content remains a small set of static items, not a dated editorial/CMS system. New news claims need owner-supplied facts.
- The full proposed 14-topic knowledge library is not complete; use the supplied guides and reviewed primary sources rather than inventing missing material.
- Mateera origin, processing, statewide shipping, current inventory, and order terms require owner confirmation before being added as facts.
- Production promotion remains blocked by the Vercel MCP result `MCP tool call requires approval, but approval policy is never`. No alternate main-branch or Vercel promotion path was used.

## Vercel setup check

- Vercel CLI is installed at version 68.0.0 and its existing account authentication was confirmed.
- The Vercel MCP is already available in this environment. Its documentation search succeeded and its read-only team list returned the FarmLift team.
- `vercel setup plugin` could not inspect the local Codex CLI shim. The documented `npx plugins add vercel/vercel-plugin --yes` fallback then installed Vercel's official plugin at user scope for Codex and registered it for GitHub Copilot CLI and VS Code.
- The installer reported that agent tools need a restart before new plugin commands load. This active agent session cannot restart itself; the current session's Vercel MCP tools remain available and authenticated.
- Human approval remains enabled for Vercel mutations; no Vercel approval policy was changed.

## Verification

- `pnpm run check`: PASS; ESLint and accessibility audit across 19 routes, zero violations and zero errors.
- `pnpm run build`: PASS; 47 static pages generated.
- `pnpm run ui:review`: PASS at 1440, 1024, 768, 430, 390, 375, and 320 px, with no horizontal overflow; resource routes and search states passed.
- Live browser search interaction: PASS, five results for `training`.
- Live Donate rendering: PASS for visible live-payment content and initialized PayPal methods; no fallback contradiction visible.
- Live robots and sitemap: PASS HTTP 200; 27 live sitemap URLs.
- Live route sweep: PASS; all 27 URLs listed in the production sitemap returned HTTP 200. The three guide routes, photo library, and `/apply` are not in the live sitemap and returned HTTP 404 on the current production deployment.
- Live production deployment verification: the production project remains on `main` commit `aac2af99e74ef9ed8c304bd3881350ce8afd4b60`; current branch changes are not live.
