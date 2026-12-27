import Link from "next/link";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/metadata";
import { findSearchDocuments } from "@/lib/content/search-index";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";

export const metadata = pageMetadata(
  "Search Farm Lift International",
  "Search published Farm Lift International website pages and information."
, "/search");

async function SearchContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = (rawQuery ?? "").trim().slice(0, 80);
  const results = query.length >= 2 ? findSearchDocuments(query) : [];

  return <div className="flex flex-1 flex-col">
    <Section bg="white" py="16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow mb-3 text-golddark">Explore the website</p>
          <Heading level={1} className="mb-3">Search Farm Lift</Heading>
          <p className="mb-8 text-textmuted">Search published pages and information currently available on this website.</p>
          <form action="/search" method="get" role="search" className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="site-search" className="sr-only">Search query</label>
            <input
              id="site-search"
              type="search"
              name="q"
              defaultValue={query}
              minLength={2}
              maxLength={80}
              placeholder="Try training, seeds, or resources"
              className="min-h-12 min-w-0 flex-1 rounded-md border border-border bg-white px-4 text-base text-textdark placeholder:text-textmuted/80"
            />
            <button type="submit" className="min-h-12 rounded-md bg-forest px-6 font-semibold text-white transition-colors hover:bg-[#10552a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">Search</button>
          </form>

          {query && <section aria-live="polite" className="mt-10">
            <h2 className="mb-5 text-xl font-semibold text-forest">
              {results.length ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${query}”` : `No results for “${query}”`}
            </h2>
            {results.length ? <ul className="grid gap-4">
              {results.map((result) => <li key={result.href}>
                <Card>
                  <h3 className="mb-2 text-lg font-semibold text-forest"><Link href={result.href} className="rounded-sm underline decoration-forest/30 underline-offset-4 hover:decoration-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">{result.title}</Link></h3>
                  <p className="text-sm leading-relaxed text-textmuted">{result.summary}</p>
                </Card>
              </li>)}
            </ul> : <p className="text-textmuted">Search uses the published pages currently listed on this site. Try a broader term or <Link href="/contact" className="font-semibold text-forest underline underline-offset-4">contact Farm Lift</Link>.</p>}
          </section>}
        </div>
      </Container>
    </Section>
  </div>;
}

export default function SearchPage(props: { searchParams: Promise<{ q?: string | string[] }> }) {
  return <Suspense fallback={<div className="flex flex-1 items-center justify-center py-24" role="status">Loading search…</div>}>
    <SearchContent {...props} />
  </Suspense>;
}
