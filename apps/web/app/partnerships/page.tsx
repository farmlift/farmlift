import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";

export const metadata = pageMetadata("Partnerships — Farm Lift International", "Explore collaboration related to farmer training, seeds and equipment access, product distribution, and U.S.–East Africa agricultural work.");

const opportunities = [
  ["Farmer training", "Practical training on sustainable farming, crops, poultry, and livestock."],
  ["Seeds and equipment access", "Collaboration that helps farmers obtain seeds and tools."],
  ["Product distribution", "Distribution opportunities for ready-to-eat Mateera watermelon seeds."],
  ["U.S.–East Africa collaboration", "Work aligned with food security, sustainable farming, and farm livelihoods."],
] as const;

export default function Partnerships() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <Heading level={1} className="mb-3">Partnerships</Heading>
    <p className="mb-10 max-w-3xl leading-relaxed text-textmuted">Farm Lift International welcomes inquiries about collaboration aligned with its farmer support, training, and agricultural focus.</p>
    <div className="grid gap-6 md:grid-cols-2">{opportunities.map(([title, description]) => <Card key={title}><Heading level={2} className="mb-3">{title}</Heading><p className="text-sm leading-relaxed text-textmuted">{description}</p></Card>)}</div>
    <p className="mt-8"><Link href="/contact" className="font-semibold text-forest underline underline-offset-4">Contact Farm Lift International</Link></p>
  </Container></Section></div>;
}
