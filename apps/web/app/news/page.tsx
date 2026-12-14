import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Notice } from "@/app/components/Notice";
import { StatusBadge } from "@/app/components/StatusBadge";

export const metadata = pageMetadata(
  "News — Farm Lift International",
  "No news has been published yet. Farm Lift International is pre-operational."
);

export default function News() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <Heading level={1} className="mb-4">News</Heading>
          <StatusBadge variant="preOperational">Pre-operational — No news yet</StatusBadge>
          <p className="text-textmuted text-sm mb-6 leading-relaxed">
            No news has been published yet. Farm Lift International is
            pre-operational. When programmes and activities begin, this page
            will share updates, announcements and learning.
          </p>
          <Notice variant="integrity" title="Information Integrity">
            No news content exists on this page. All updates will be published
            when programmes and activities begin.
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
