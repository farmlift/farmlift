import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata("Agricultural Resources — Farm Lift International", "Farm Lift International is building an agricultural knowledge library. Resources will be published here as they are developed and reviewed.");

export default function Resources() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <Heading level={1} className="mb-4">Agricultural Resources</Heading>
    <Notice variant="info">Farm Lift International is building an agricultural knowledge library. Resources will be published here as they are developed and reviewed.</Notice>
  </Container></Section></div>;
}
