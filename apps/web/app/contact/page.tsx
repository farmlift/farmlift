import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata(
  "Contact — Farm Lift International",
  "Farm Lift International is pre-operational. No offices or staff are currently in place."
);

export default function Contact() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">
              Get in Touch
            </Heading>
            <p className="text-textmuted">
              Farm Lift International is pre-operational. No offices or staff are currently in place.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <Card>
              <Heading level={2} className="mb-3">Proposed Headquarters</Heading>
              <p className="text-textmuted text-sm mb-4">
                Blaine, Minnesota, United States — a proposed location, not an established office.
              </p>
              <Heading level={2} className="mb-3">General Enquiries</Heading>
              <p className="text-textmuted text-sm">
                Use the contact form below. This channel is monitored as capacity allows.
              </p>
            </Card>
            <Card>
              <Notice variant="integrity" title="Contact channels are not yet published">
                Farm Lift International is pre-operational. Telephone, email and office contact details will be published once the organisation is established and operational.
              </Notice>
            </Card>
          </div>

          <Notice variant="integrity" title="Information Integrity">
            No phone number, email address or physical office is published because no established office or staff exist. Blaine, Minnesota is a proposed headquarters location only. Submissions via this form do not establish any operational presence.
          </Notice>
        </Container>
      </Section>
    </div>
  );
}
