import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Notice } from "@/app/components/Notice";
import { StatusBadge } from "@/app/components/StatusBadge";

export const metadata = pageMetadata(
  "Agricultural Resources — Farm Lift International",
  "No resources are currently available. Farm Lift International intends to publish agricultural education materials, training resources and practical guides as programmes develop."
);

export default function Resources() {
  const resourceCategories = [
    "Farmer training guides",
    "Climate-smart agriculture resources",
    "Market access information",
    "Financial inclusion resources",
    "Sustainable farming practices",
  ];

  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <Heading level={1} className="mb-4">Agricultural Resources</Heading>
          <StatusBadge variant="preOperational">
            Pre-operational — No resources available
          </StatusBadge>
          <p className="text-textmuted text-sm mb-6 leading-relaxed">
            No resources are currently available. Farm Lift International
            intends to publish agricultural education materials, training
            resources and practical guides as programmes develop. These are
            planned future offerings.
          </p>
          <Section bg="warmcream" py="12">
            <Heading level={2} className="mb-4">Intended Resource Categories</Heading>
            <ul className="list-disc pl-5 text-textmuted text-sm space-y-2">
              {resourceCategories.map((category, idx) => (
                <li key={idx}>{category}</li>
              ))}
            </ul>
          </Section>
          <Notice variant="integrity" title="Information Integrity">
            No resources exist for download on this page. All resource
            publications are intended future offerings subject to development
            and verification.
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
