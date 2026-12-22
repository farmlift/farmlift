import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { programmes } from "@/lib/content/programmes";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";

export function generateStaticParams() {
  return programmes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const programme = programmes.find((item) => item.slug === slug);
  if (!programme) return { title: "Programme Not Found" };
  return pageMetadata(`${programme.title} — Farm Lift International`, programme.shortDescription);
}

export default async function ProgrammeDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const programme = programmes.find((item) => item.slug === slug);
  if (!programme) notFound();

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
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <Heading level={2} className="mb-3">Purpose</Heading>
              <p className="mb-5 text-sm leading-relaxed text-textmuted">{programme.aim}</p>
              <Heading level={3} className="mb-2">Focus areas</Heading>
              <ul className="list-disc space-y-2 pl-5 text-sm text-textmuted">
                {programme.focusAreas.map((area) => <li key={area}>{area}</li>)}
              </ul>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Possible approaches</Heading>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-textmuted">
                {programme.possibleApproaches.map((approach) => <li key={approach}>{approach}</li>)}
              </ul>
              <Heading level={3} className="mb-2 mt-6">Intended participants</Heading>
              <p className="text-sm leading-relaxed text-textmuted">{programme.intendedParticipants}</p>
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
