import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { StatusBadge } from "@/app/components/StatusBadge";
import { countries } from "@/lib/content/countries";

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ slug }: { slug: string }) {
  const country = countries.find((c) => c.slug === slug);
  if (!country) {
    return { title: "Country Not Found" };
  }
  return pageMetadata(
    `${country.name} — Farm Lift International`,
    country.regionalContext
  );
}

export default async function CountryDetail({
  params,
}: {
  params: { slug: string };
}) {
  const resolvedParams = await params;
  const country = countries.find((c) => c.slug === resolvedParams.slug);

  if (!country) {
    notFound();
  }

  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="flex items-center gap-2 text-sm text-textmuted mb-6">
            <Link href="/" className="hover:text-agri transition-colors">
              Home
            </Link>
            <span className="text-border">/</span>
            <Link
              href="/regions"
              className="hover:text-agri transition-colors"
            >
              Where We Work
            </Link>
            <span className="text-border">/</span>
            <span className="text-forest">{country.name}</span>
          </div>
          <Heading level={1} className="mb-4">{country.name}</Heading>
          <StatusBadge variant="prospective">Prospective</StatusBadge>
          <p className="text-textmuted text-sm mb-6">
            {country.regionalContext}
          </p>
          <Section bg="white" py="12">
            <Heading level={2} className="mb-4">
              Farm Lift International in {country.name}
            </Heading>
            <p className="text-textmuted text-sm leading-relaxed">
              Farm Lift International does not currently operate in{" "}
              {country.name}. This country is considered a prospective programme
              area. No partnerships, offices, staff, or activities are
              established here.
            </p>
          </Section>
          <Section bg="warmcream" py="12">
            <Heading level={2} className="mb-4">Intended Focus</Heading>
            <ul className="list-disc pl-5 text-textmuted text-sm space-y-2">
              {country.intendedFocus.map((focus, idx) => (
                <li key={idx}>{focus}</li>
              ))}
            </ul>
          </Section>
          <div className="mt-8">
            <Link href="/regions" className="text-forest hover:text-agri transition-colors">
              ← Back to Regions
            </Link>
          </div>
        </Container>
      </Section>
    </div>
  );
}
