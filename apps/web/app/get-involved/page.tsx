import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Notice } from "@/app/components/Notice";
import { StatusBadge } from "@/app/components/StatusBadge";

export const metadata = pageMetadata(
  "Get Involved — Farm Lift International",
  "Farm Lift International is pre-operational. No volunteer programme, donation channel or engagement opportunity is currently active."
);

export default function GetInvolved() {
  const engagementCategories = [
    "Volunteer agricultural professionals",
    "Youth and women in agriculture",
    "Donors and philanthropic partners",
    "Research and innovation partners",
  ];

  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <Heading level={1} className="mb-4">Get Involved</Heading>
          <StatusBadge variant="preOperational">
            Pre-operational — No engagement channels active
          </StatusBadge>
          <p className="text-textmuted text-sm mb-6 leading-relaxed">
            Farm Lift International is pre-operational. No volunteer programme,
            donation channel or engagement opportunity is currently active. When
            the organisation is established, this page will describe ways to
            participate.
          </p>
          <Section bg="warmcream" py="12">
            <Heading level={2} className="mb-4">Intended Engagement Categories</Heading>
            <ul className="list-disc pl-5 text-textmuted text-sm space-y-2">
              {engagementCategories.map((category, idx) => (
                <li key={idx}>{category}</li>
              ))}
            </ul>
          </Section>
          <Notice variant="integrity" title="Information Integrity">
            No volunteer programme, donation channel or sign-up mechanism exists
            on this page. All engagement opportunities are intended future
            offerings subject to establishment.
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
