import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata(
  "Partnerships — Farm Lift International",
  "Learn about Farm Lift International's collaboration interests and how to make a partnership inquiry."
, "/partnerships");

const interests = [
  ["Farmer learning", "Ideas related to practical agricultural learning and farmer-led priorities. Discussions may include training topics, demonstrations, or learning materials, subject to separate planning and confirmed availability."],
  ["Resources and tools", "Exploring access to appropriate seeds, equipment, technology, and useful learning materials. Any proposed offer or distribution would need review for local suitability, quality, logistics, and an agreed process."],
  ["Sustainable agriculture", "Knowledge sharing related to soil, water, climate resilience, and farm livelihoods. Collaboration ideas should be grounded in local conditions and do not imply an existing project."],
  ["Markets and value addition", "Exploring market information, processing, handling, and distribution questions. Inquiries may include US–East Africa collaboration but do not imply a buyer, shipment, or implementation agreement."],
] as const;

export default function Partnerships() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10 max-w-3xl">
      <p className="eyebrow mb-3 text-golddark">Work together</p>
      <Heading level={1} className="mb-3">Partnerships</Heading>
      <p className="text-sm leading-relaxed text-textmuted">Farm Lift International is open to inquiries about collaboration aligned with its agricultural focus. The topics below describe areas of interest, not existing agreements or active projects.</p>
    </div>
    <div className="grid gap-5 md:grid-cols-2">{interests.map(([title, detail]) => <Card key={title}>
      <Heading level={2} className="mb-2">{title}</Heading>
      <p className="text-sm leading-relaxed text-textmuted">{detail}</p>
    </Card>)}</div>
    <Card bg="warmcream" className="mt-8">
      <Heading level={2} className="mb-3">What to include in an inquiry</Heading>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-textmuted">
        <li>Your organization and preferred contact details.</li>
        <li>The country or community relevant to the idea.</li>
        <li>The need, proposed contribution, and any timing or funding assumptions.</li>
        <li>Any evidence or permissions needed to discuss the work.</li>
      </ul>
    </Card>
    <Notice variant="info" title="No partner directory is published">No partnership, funding, procurement, or implementation commitment is implied by this page. Each inquiry needs separate review.</Notice>
    <p className="mt-6"><Link href="/contact" className="font-semibold text-forest underline underline-offset-4">Send a partnership inquiry</Link></p>
  </Container></Section></div>;
}
