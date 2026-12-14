import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Notice } from "@/app/components/Notice";
import { StatusBadge } from "@/app/components/StatusBadge";

export const metadata = pageMetadata(
  "Partnerships — Farm Lift International",
  "No partnerships are currently established. Farm Lift International intends to cooperate with farmers, governments, research institutions, development organisations and private-sector partners across East Africa."
);

export default function Partnerships() {
  const partnerCategories = [
    "Smallholder farmers and farming communities",
    "Governments and development agencies",
    "Agricultural research institutions and universities",
    "Agricultural cooperatives and community organisations",
    "Corporate and private-sector partners",
    "International donors and philanthropic foundations",
  ];

  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <Heading level={1} className="mb-4">Partnerships</Heading>
          <StatusBadge variant="preOperational">
            Pre-operational — No partnerships established
          </StatusBadge>
          <p className="text-textmuted text-sm mb-6 leading-relaxed">
            No partnerships are currently established. Farm Lift International
            intends to cooperate with farmers, governments, research
            institutions, development organisations and private-sector partners
            across East Africa. These are intended partner categories, not named
            organisations.
          </p>
          <Section bg="warmcream" py="12">
            <Heading level={2} className="mb-4">Intended Partner Categories</Heading>
            <ul className="list-disc pl-5 text-textmuted text-sm space-y-2">
              {partnerCategories.map((category, idx) => (
                <li key={idx}>{category}</li>
              ))}
            </ul>
          </Section>
          <Notice variant="integrity" title="Information Integrity">
            No named partners exist on this page. All partnerships are intended
            future collaborations subject to verification and establishment.
          </Notice>
          <div className="mt-8">
            <Link href="/" className="text-forest hover:text-agri transition-colors">
              ← Back to Home
            </Link>
          </div>
        </Container>
      </Section>
    </div>
  );
}
