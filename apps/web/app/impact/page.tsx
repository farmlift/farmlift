import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata(
  "Impact Reporting — Farm Lift International",
  "How Farm Lift International can document activities, review evidence, protect privacy, and publish verified impact information."
);

const steps = [
  { title: "1. Define the question", detail: "State what activity or change is being assessed, who it concerns, the location, and the reporting period." },
  { title: "2. Separate outputs and outcomes", detail: "Record what was delivered separately from any resulting change. Participation or distribution alone does not prove an outcome." },
  { title: "3. Keep evidence", detail: "Use dated records and identify the source, method, limitations, and person responsible for checking each figure." },
  { title: "4. Protect people", detail: "Collect only necessary information, obtain publication consent separately, and avoid exposing private participant details." },
  { title: "5. Review and publish", detail: "Have a responsible reviewer check the evidence. Publish a period, method, limitations, and corrections with any report." },
];

export default function Impact() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10 max-w-3xl">
      <p className="eyebrow mb-3 text-golddark">Evidence and accountability</p>
      <Heading level={1} className="mb-3">Impact Reporting</Heading>
      <p className="text-sm leading-relaxed text-textmuted">Farm Lift International has not published verified impact figures on this site. This page sets out a transparent reporting method and does not claim that a measurement system or programme results already exist.</p>
    </div>
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{steps.map((step) => <Card key={step.title}>
      <Heading level={2} className="mb-2 text-xl">{step.title}</Heading>
      <p className="text-sm leading-relaxed text-textmuted">{step.detail}</p>
    </Card>)}</div>
    <Card bg="warmcream" className="mt-8">
      <Heading level={2} className="mb-3">Possible indicators to define</Heading>
      <p className="mb-3 text-sm leading-relaxed text-textmuted">If relevant activities are confirmed and records are available, a future report could define measures such as:</p>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-textmuted">
        <li>Activities delivered, dates, and locations.</li>
        <li>People reached, using a clear counting method and privacy safeguards.</li>
        <li>Resources or equipment distributed, with eligibility and inventory records.</li>
        <li>Follow-up observations, with a defined period and limits on attributing change.</li>
      </ul>
    </Card>
    <Notice variant="info" title="No unverified totals">No beneficiaries, partnerships, farm outcomes, funding totals, or completed projects are represented here as verified results.</Notice>
  </Container></Section></div>;
}
