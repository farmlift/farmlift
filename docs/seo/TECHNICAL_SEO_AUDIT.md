# Technical SEO audit

Date: 2026-12-15. Scope is repository inspection, not Search Console data.

## Present

- App Router route metadata, shared metadata helper, sitemap, robots, and Open Graph image route.
- Static programme/region routes and metadata.
- Local fonts and server-rendered public routes.

## Gaps / review actions

- No multilingual or regional URL variants; therefore no `hreflang` implementation should be added until real localized versions exist.
- Country routes must not be treated as evidence of local operations.
- Validate canonical base URL consistency in metadata, sitemap, and robots after any deployment URL change.
- Do not treat placeholder/resource-in-development pages as deep indexed content.
- No Search Console, Bing Webmaster, or analytics data was available in this code audit.

Google's [localized versions guidance](https://developers.google.com/search/docs/specialty/international/localized-versions) recommends annotations when multiple language or region versions actually exist. Google's [multi-regional site guidance](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) describes URL and targeting choices. No region/language plan should be inferred from this guidance alone.
