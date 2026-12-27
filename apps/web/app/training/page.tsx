import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";
import { PhotoFigure } from "@/app/components/PhotoFigure";

export const metadata = pageMetadata(
  "Training & Learning — Farm Lift International",
  "Explore the agricultural learning topics Farm Lift International focuses on and ask about current training availability."
, "/training");

const topics = [
  { name: "Sustainable farming", detail: "Explore soil health, water management, and climate-resilient practices for small and family farms. Any practice needs to fit local conditions and reviewed professional guidance." },
  { name: "Crops", detail: "Consider crop selection, planting, and management for productive farms. Learning materials can help farmers identify questions to discuss with local advisers." },
  { name: "Poultry", detail: "Review poultry care, including pasture-raised chickens. Health, housing, and treatment decisions should follow qualified local veterinary guidance." },
  { name: "Livestock", detail: "Explore practical livestock management for small and family farms. Diagnosis and treatment decisions belong with a qualified local veterinarian." },
];

export default function Training() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10 max-w-3xl">
      <p className="eyebrow mb-3 text-golddark">Learning and practice</p>
      <Heading level={1} className="mb-3">Training &amp; Learning</Heading>
      <p className="text-sm leading-relaxed text-textmuted">Farm Lift International&apos;s learning topics of focus include sustainable farming, crops, poultry, and livestock for small and family farms, including women in agriculture. Training availability, locations, and registration are not confirmed here; contact Farm Lift to ask about current options.</p>
    </div>
    <PhotoFigure id="0e8270247205aed723b94c18a05cbf9a" className="mb-8 max-w-4xl" />
    <div className="grid gap-5 sm:grid-cols-2">{topics.map((topic, index) => <Card key={topic.name}>
      <p className="eyebrow mb-3 text-golddark">Topic {String(index + 1).padStart(2, "0")}</p>
      <Heading level={2} className="mb-2">{topic.name}</Heading>
      <p className="text-sm leading-relaxed text-textmuted">{topic.detail}</p>
    </Card>)}</div>
    <Card bg="warmcream" className="mt-8">
      <Heading level={2} className="mb-3">A practical learning approach</Heading>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-textmuted">
        <li>Begin with the learner&apos;s question and local farm conditions.</li>
        <li>Use plain language, demonstration, and accessible materials where available.</li>
        <li>Identify when a subject needs a qualified agronomist, veterinarian, or other local specialist.</li>
      </ul>
    </Card>
    <Notice variant="pending" title="Check current availability">Training availability, location, fees, and registration details are not published here. Contact Farm Lift to ask what is currently available.</Notice>
    <p className="mt-6"><Link href="/contact" className="font-semibold text-forest underline underline-offset-4">Get in touch about training</Link></p>
  </Container></Section></div>;
}
