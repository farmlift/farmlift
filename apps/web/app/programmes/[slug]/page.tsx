import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Notice } from "@/app/components/Notice";
import { StatusBadge } from "@/app/components/StatusBadge";
import { programmes } from "@/lib/content/programmes";

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programme = programmes.find((p) => p.slug === slug);
  if (!programme) {
    return { title: "Programme Not Found" };
  }
  return pageMetadata(
    `${programme.title} — Farm Lift International`,
    programme.shortDescription
  );
}

export default async function ProgrammeDetail({
  params,
}: {
  params: { slug: string };
}) {
  const resolvedParams = await params;
  const programme = programmes.find((p) => p.slug === resolvedParams.slug);

  if (!programme) {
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
              href="/programmes"
              className="hover:text-agri transition-colors"
            >
              Programmes
            </Link>
            <span className="text-border">/</span>
            <span className="text-forest">{programme.title}</span>
          </div>
          <Heading level={1} className="mb-4">
            {programme.title}
          </Heading>
          <StatusBadge variant="planned">Planned — Not Active</StatusBadge>
          <p className="text-textmuted text-sm mb-6">
            {programme.tagline}
          </p>
          <Notice variant="integrity">
            This programme area is planned. No field activities are currently underway.
          </Notice>
          <Section bg="white" py="12">
            <Heading level={2} className="mb-4">Intended Outcomes</Heading>
            <ul className="list-disc pl-5 text-textmuted text-sm space-y-2">
              {programme.intendedOutcomes.map((outcome, idx) => (
                <li key={idx}>{outcome}</li>
              ))}
            </ul>
          </Section>
          <Section bg="warmcream" py="12">
            <Heading level={2} className="mb-4">Intended Beneficiaries</Heading>
            <ul className="list-disc pl-5 text-textmuted text-sm space-y-2">
              {programme.intendedBeneficiaries.map((beneficiary, idx) => (
                <li key={idx}>{beneficiary}</li>
              ))}
            </ul>
          </Section>
          <Section bg="white" py="12">
            <Heading level={2} className="mb-4">Focus Areas</Heading>
            <ul className="list-disc pl-5 text-textmuted text-sm space-y-2">
              {programme.focusAreas.map((area, idx) => (
                <li key={idx}>{area}</li>
              ))}
            </ul>
          </Section>
          <Section bg="white" py="12">
            <Heading level={2} className="mb-4">Status</Heading>
            <p className="text-textmuted text-sm leading-relaxed">
              {programme.title} has not yet commenced. Farm Lift International is pre-operational, and this programme area will only be implemented as funding, partnerships and capacity are secured.
            </p>
          </Section>
          <div className="mt-8">
            <Link href="/programmes" className="text-forest hover:text-agri transition-colors">
              ← Back to Programmes
            </Link>
          </div>
        </Container>
      </Section>
    </div>
  );
}
