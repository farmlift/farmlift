import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Notice } from "@/app/components/Notice";
import { StatusBadge } from "@/app/components/StatusBadge";

export const metadata = pageMetadata(
  "Impact Reporting — Farm Lift International",
  "Farm Lift International is pre-operational. No programmes have been implemented, no beneficiaries have been served, and no impact data exists."
);

export default function Impact() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <Heading level={1} className="mb-4">Impact Reporting</Heading>
          <StatusBadge variant="preOperational">
            Pre-operational — No impact data yet
          </StatusBadge>
          <p className="text-textmuted text-sm mb-6 leading-relaxed">
            Farm Lift International is pre-operational. No programmes have been
            implemented, no beneficiaries have been served, and no impact data
            exists. When programmes begin, this page will report on reach,
            outcomes and learning.
          </p>
          <Notice variant="integrity" title="Information Integrity">
            No impact statistics are claimed on this page. Farm Lift
            International does not fabricate achievements.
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
