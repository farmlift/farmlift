import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Button } from "@/app/components/Button";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata(
  "Donate — Farm Lift International",
  "Farm Lift International is pre-operational. Donation channels will be published once the organisation is established and operational."
);

export default function Donate() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="text-center mb-12">
            <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">
              Support Farm Lift International
            </Heading>
            <p className="text-textmuted text-sm leading-relaxed">
              Farm Lift International is pre-operational. Donation channels will be published once the organisation is established and operational.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card>
              <Heading level={2} className="mb-2">One-time donation</Heading>
              <p className="text-textmuted text-sm mb-4">
                Make a single contribution to support farmer empowerment, agricultural education, and sustainable agriculture programmes across East Africa.
              </p>
              <Button disabled size="md">
                Continue to secure checkout
              </Button>
              <p className="mt-2 text-[0.8rem] text-textmuted italic">
                Payment provider not yet connected. This button will activate once NardoPay integration is complete.
              </p>
            </Card>
            <Card>
              <Heading level={2} className="mb-2">Recurring donation</Heading>
              <p className="text-textmuted text-sm mb-4">
                Set up a recurring contribution to provide sustained support for agricultural development programmes. Frequency and amount to be confirmed when the donation platform is live.
              </p>
              <Button disabled size="md">
                Continue to secure checkout
              </Button>
              <p className="mt-2 text-[0.8rem] text-textmuted italic">
                Payment provider not yet connected. This button will activate once NardoPay integration is complete.
              </p>
            </Card>
          </div>

          <Notice variant="integrity" title="Information Integrity">
            No donation platform is currently operational. No donation amounts, payment methods, or donor records exist. All fundraising capabilities are future ambitions subject to verification and partnership.
          </Notice>
        </Container>
      </Section>
    </div>
  );
}
