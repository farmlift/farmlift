# Attached HTML publication and asset report

## Archive inspection

The supplied `attachments (6).zip` was inspected from the project attachment. It contains 71 entries: five HTML entries (four distinct documents), 65 JPG entries, and one PDF. The archive has 64 unique JPG contents; the two files named `d749812e12c30762bf6d808e0aa10b59.jpg` and `d749812e12c30762bf6d808e0aa10b59_1.jpg` have identical bytes. One copy is retained in the public image library.

The three agricultural guides have no script elements or inline event-handler attributes. Their photographs are embedded as data URIs, so the full guide content remains available without third-party image hosting. The guides include external educational references; no new external script or runtime dependency was introduced.

## Original HTML files

| Original archive entry | Handling | Public route |
| --- | --- | --- |
| `farm-lift-cattle-diseases.html` | Published as supplied, including its embedded illustrations, article structure, metadata, and references. | `/resources/cattle-diseases` (standalone source: `/guides/cattle-diseases.html`) |
| `farm-lift-healthy-soil.html` | Published as supplied, including its embedded illustrations, article structure, metadata, and references. | `/resources/healthy-soil` (standalone source: `/guides/healthy-soil.html`) |
| `farm-lift-healthy-soil (1).html` | Exact duplicate of `farm-lift-healthy-soil.html`; not published a second time. | Uses `/resources/healthy-soil` |
| `farm-lift-chicken-health.html` | Published as supplied, including its embedded illustrations, article structure, metadata, and references. | `/resources/chicken-health` (standalone source: `/guides/chicken-health.html`) |
| `Farm Lift International Logo.html` | Inspected, including its inline bundler scripts. Not published or executed as a public article. | None |

The PDF `Farm Lift International Logo.pdf` was inspected visually. Its pages contain the Farm Lift sprout mark and wordmark lockups. The horizontal lockup is integrated in the site header at `apps/web/public/farm-lift-logo-lockup.jpg`.

## Publication implementation

- The three originals are in `apps/web/public/guides/` and are served directly as standalone HTML.
- Each extensionless route wraps its corresponding same-origin HTML in a titled, script-disabled iframe. A direct standalone link is also available. The source guide styles and embedded images remain intact.
- The Agricultural Resources page links to all three guides and to the photo library.
- The three guide routes and photo library are included in the sitemap and website search index. The existing Knowledge navigation links to the Agricultural Resources index.
- Archive JPGs are available in `apps/web/public/media/`. The photo library at `/resources/photo-library` displays all 64 unique images in Fields and soil, Poultry, and Swine groups with captions and alternative text based on visible content. Captions do not assert people, farms, locations, diagnoses, or activities that the images cannot establish.
- The image catalog and its captions are maintained in `apps/web/lib/content/image-catalog.ts`.

## Verification and release evidence

| Check | Result |
| --- | --- |
| Archive entries and duplicate image handling | 71 entries; 64 unique JPG contents; one exact duplicate omitted |
| Guide content | Passed; SHA-256 matches for each of the three archive source files and published copies |
| Lint | Passed after correcting existing unescaped apostrophes and internal-link component usage |
| Accessibility audit | Passed with zero violations and zero errors across all 19 configured routes, including all four new resource routes |
| Production build | Passed (`pnpm run build`; 47 static pages generated, three guide routes and the photo library included) |
| Local responsive and route checks | Passed at 390px and 1440px on all three guide pages and the photo library; no horizontal overflow. Site UI review also passed at 320, 375, 390, 430, 768, 1024, and 1440px. |
| Recruitment API local smoke checks | Passed: invalid verification invite returned 403 without Resend configuration; honeypot returned 200; apply submission without Resend configuration returned 500. `node --check api/send.js` passed. |
| Recruitment site pre-launch audit | Passed: `python scripts/verify.py` checked all four local HTML routes, 15 base images and referenced variants, no orphan images, SMTP PHP handler, `srcset` coverage, and manifest consistency. |
| Commit and push | Passed: commit `4bbd7dfca55d99c7d54ef57397c7c78c9a95bf58` pushed to `origin/codex/harden-send` |
| Vercel preview | Passed: after setting the applicant project root to `farmlift-site/`, redeployment `dpl_89jyBrijZPnL8pK8PxuHqoJQbC24` reached `READY` for branch `codex/harden-send` at commit `ab3bd6de4e83610cd5fccc299bbfc68aef21c3d1`. Preview HTTP requests redirect to Vercel SSO. |
| Vercel production deployment | Blocked: Vercel MCP rejected the authorized promotion with `MCP tool call requires approval, but approval policy is never` |
| Live URL checks | Preview paths redirect to Vercel SSO. Production remains on its previous deployment; the new routes are not yet live on the production domain. |

The authenticated Vercel context identifies the `farmlift` institutional site production project and `https://farmlift.vercel.app/` under the FarmLift team. The separate applicant project is `farmlift-brqt`; its root directory was corrected to `farmlift-site/`. Latest branch redeployment `dpl_6UVqdv97cVkPF2npp6oMmgsqZ7Ac` reached `READY` for commit `160b1982ff3e5dde7d7e0d489c77e4a1d306844c1`. Read-only HTTP requests to applicant preview aliases redirect to Vercel SSO. The applicant project has only its default `farmlift-brqt.vercel.app` domain and no custom domain; SSO protection is enabled for non-custom domains. Its Vercel environment has no variables, including `RESEND_API_KEY`. The latest institutional production deployment remains `dpl_AHVwo1hyFQkDUiedjBnW2EL76gvT` on `main` at `aac2af99e74ef9ed8c304bd3881350ce8afd4b60`. Vercel rejected promotion with `MCP tool call requires approval, but approval policy is never`; no alternate production operation was used. No real application email can be sent until a sender credential is configured, and no Gmail connector is available to confirm delivery. Production publication and public route/email verification remain blocked.

## Archive image manifest

The 64 unique image filenames and their individual captions are the source of truth in `apps/web/lib/content/image-catalog.ts`. A second copy of the archive image is intentionally omitted because it is byte-identical to the retained JPG. The four archive HTML entries are accounted for above; all 65 original JPG entries are accounted for by the 64 published images plus that duplicate.
