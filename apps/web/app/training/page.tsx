import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";

export const metadata = pageMetadata("Training — Farm Lift International", "Farm Lift International provides practical training on sustainable farming, crops, poultry, and livestock for small and family farms, including women in agriculture, in the United States and across East Africa.");

const learningAreas = [
  { name: "Sustainable farming", description: "Practical training on sustainable farming." },
  { name: "Crops", description: "Practical training on crops." },
  { name: "Poultry", description: "Practical training on poultry." },
  { name: "Livestock", description: "Practical training on livestock." },
];

export default function Training() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-12 max-w-3xl"><Heading level={1} className="mb-3">Training &amp; Learning</Heading><p className="text-textmuted text-sm leading-relaxed">Farm Lift International provides practical training on sustainable farming, crops, poultry, and livestock — for small and family farms, including women in agriculture, in the United States and across East Africa.</p></div>
    <div className="grid gap-6 sm:grid-cols-2">{learningAreas.map((area) => <Card key={area.name}><Heading level={2} className="mb-2">{area.name}</Heading><p className="text-sm leading-relaxed text-textmuted">{area.description}</p></Card>)}</div>
    <p className="mt-8"><Link href="/contact" className="font-semibold text-forest underline underline-offset-4">Contact Farm Lift International about training</Link></p>
  </Container></Section></div>;
}
