import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { programmes } from "@/lib/content/programmes";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";
import { PhotoFigure } from "@/app/components/PhotoFigure";

const programmePhotos: Record<string, string> = {
  "farmer-empowerment": "25be4f94ac301b09ba5820c4fada12ef",
  "agricultural-education": "5235993063d61b2ba941df7112493394",
  "agricultural-innovation": "3862d8e495cf2e3662d1fc5fe6ec5ec5",
  "sustainable-agriculture": "1cfdf2751401b53eb027ed11e0aad046",
  "agricultural-finance": "0183f0e4c532d64afeccb718e2388bbe",
  "markets-value-addition": "20e6a70ed897dbf8f7ab77934574ac94",
};

const programmeNarratives: Record<string, { challenge: string; objectives: string; outcomes: string }> = {
  "farmer-empowerment": {
    challenge: "Farmers need practical knowledge and a meaningful voice in decisions affecting their farms and livelihoods.",
    objectives: "Support farmer-led priorities, practical skills, and access to useful information for small and family farms.",
    outcomes: "Accessible learning and support may help farmers make informed decisions; no specific result is promised.",
  },
  "agricultural-education": {
    challenge: "Agricultural information can be difficult to apply when it is not clear, accessible, or reviewed for relevance.",
    objectives: "Make practical learning on crops, poultry, livestock, and farm management easier to understand.",
    outcomes: "Clear learning materials may help people explore farm questions and seek suitable local advice.",
  },
  "agricultural-innovation": {
    challenge: "Tools and technology need to fit farm tasks, local conditions, cost, safety, and maintenance needs.",
    objectives: "Consider appropriate agricultural tools and modern approaches against clearly identified farm needs.",
    outcomes: "Careful assessment may help farmers compare options; no equipment access or productivity result is promised.",
  },
  "sustainable-agriculture": {
    challenge: "Soil, water, and climate conditions vary and can affect farm resources and production choices.",
    objectives: "Promote locally appropriate attention to soil health, water management, and climate resilience.",
    outcomes: "Better informed resource decisions may support long-term farm stewardship; outcomes depend on local conditions.",
  },
  "agricultural-finance": {
    challenge: "Farm costs, income, seasonal decisions, and risk can be difficult to assess without clear planning information.",
    objectives: "Focus on financial inclusion, farm planning, and enterprise development without presenting Farm Lift as a lender or adviser.",
    outcomes: "Planning knowledge may help clarify decisions; no loan, funding, income, or financial outcome is promised.",
  },
  "markets-value-addition": {
    challenge: "Farmers may need clearer information about quality, handling, storage, processing, and market requirements.",
    objectives: "Explore market access and value-addition opportunities while avoiding promises of buyers or sales.",
    outcomes: "Understanding options may inform farm decisions; no buyer, distribution agreement, or market result is promised.",
  },
};

export function generateStaticParams() {
  return programmes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const programme = programmes.find((item) => item.slug === slug);
  if (!programme) return { title: "Programme Not Found" };
  return pageMetadata(`${programme.title} — Farm Lift International`, programme.shortDescription, `/programmes/${slug}`);
}

export default async function ProgrammeDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const programme = programmes.find((item) => item.slug === slug);
  if (!programme) notFound();
  const narrative = programmeNarratives[programme.slug];

  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="mb-6 flex items-center gap-2 text-sm text-textmuted">
            <Link href="/" className="hover:text-agri transition-colors">Home</Link>
            <span className="text-border">/</span>
            <Link href="/programmes" className="hover:text-agri transition-colors">Programmes</Link>
            <span className="text-border">/</span>
            <span className="text-forest">{programme.title}</span>
          </div>
          <Heading level={1} className="mb-4">{programme.title}</Heading>
          <p className="mb-8 max-w-3xl text-textmuted leading-relaxed">{programme.shortDescription}</p>
          <PhotoFigure id={programmePhotos[programme.slug]} className="mb-8 max-w-4xl" />
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <Heading level={2} className="mb-3">Purpose</Heading>
              <p className="mb-5 text-sm leading-relaxed text-textmuted">{programme.aim}</p>
              <Heading level={3} className="mb-2">Challenge</Heading>
              <p className="mb-5 text-sm leading-relaxed text-textmuted">{narrative.challenge}</p>
              <Heading level={3} className="mb-2">Objectives</Heading>
              <p className="mb-5 text-sm leading-relaxed text-textmuted">{narrative.objectives}</p>
              <Heading level={3} className="mb-2">Focus areas</Heading>
              <ul className="list-disc space-y-2 pl-5 text-sm text-textmuted">
                {programme.focusAreas.map((area) => <li key={area}>{area}</li>)}
              </ul>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Proposed interventions</Heading>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-textmuted">
                {programme.possibleApproaches.map((approach) => <li key={approach}>{approach}</li>)}
              </ul>
              <Heading level={3} className="mb-2 mt-6">Intended beneficiaries</Heading>
              <p className="text-sm leading-relaxed text-textmuted">{programme.intendedParticipants}</p>
              <Heading level={3} className="mb-2 mt-6">Anticipated outcomes</Heading>
              <p className="text-sm leading-relaxed text-textmuted">{narrative.outcomes}</p>
              <Heading level={3} className="mb-2 mt-6">Related resources</Heading>
              <p className="text-sm leading-relaxed text-textmuted">Explore the <Link className="font-semibold text-forest underline underline-offset-4" href="/resources">Agricultural Resources collection</Link> for current learning guides and references.</p>
            </Card>
          </div>
          <Notice variant="info" title="Availability and scope">{programme.availability} Contact Farm Lift to ask what is currently available.</Notice>
          <div className="mt-8">
            <Link href="/programmes" className="text-forest hover:text-agri transition-colors">← Back to Programmes</Link>
          </div>
        </Container>
      </Section>
    </div>
  );
}
