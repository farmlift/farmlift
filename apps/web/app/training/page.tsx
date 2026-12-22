import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata(
  "Training & Learning — Farm Lift International",
  "Explore the agricultural learning topics Farm Lift International focuses on and ask about current training availability."
);

const topics = [
  { name: "Soil and water", detail: "Soil observation, water use, and locally appropriate conservation choices. Learners can compare practices with local conditions and seek specialist advice where needed." },
  { name: "Crop production", detail: "Planning, crop care, and harvest handling. Learning can help farmers identify practical questions to take to a local adviser." },
  { name: "Poultry and livestock", detail: "Daily observation, safe handling, and prevention. Diagnosis and treatment decisions should be guided by a qualified local veterinarian." },
  { name: "Farm planning", detail: "Basic records, costs, seasonal decisions, and identifying resources a farm may need. Simple records can support farm decisions but do not replace advice from a qualified financial professional." },
];

export default function Training() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10 max-w-3xl">
      <p className="eyebrow mb-3 text-golddark">Learning and practice</p>
      <Heading level={1} className="mb-3">Training &amp; Learning</Heading>
      <p className="text-sm leading-relaxed text-textmuted">Farm Lift International identifies practical agricultural learning as a focus. The topics below describe a learning outline; they do not confirm a current course, schedule, trainer, or local programme.</p>
    </div>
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
    <p className="mt-6"><Link href="/contact" className="font-semibold text-forest underline underline-offset-4">Ask about training</Link></p>
  </Container></Section></div>;
}
