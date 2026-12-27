import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Button } from "@/app/components/Button";

export const metadata = pageMetadata(
  "Donation cancelled — Farm Lift International",
  "The sandbox donation test was cancelled. No payment was taken."
, "/donate/cancel");

export default function DonateCancel() {
  return (
    <Section bg="white" py="16"><Container>
      <Heading level={1} className="mb-4">Donation cancelled</Heading>
      <p className="mb-6 text-textmuted">Donation cancelled. No payment was taken.</p>
      <Button href="/donate">Return to donations</Button>
    </Container></Section>
  );
}
