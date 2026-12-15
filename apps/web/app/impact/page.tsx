import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata("Impact Reporting — Farm Lift International", "Farm Lift International is developing its impact-tracking and reporting framework. Verified results will be published as they are confirmed.");

export default function Impact() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <Heading level={1} className="mb-4">Impact Reporting</Heading>
    <Notice variant="info">Farm Lift International is developing its impact-tracking and reporting framework. Verified results will be published as they are confirmed.</Notice>
  </Container></Section></div>;
}
