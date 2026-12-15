import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Notice } from "@/app/components/Notice";
import { IllustrationFigure } from "@/app/components/IllustrationFigure";

export const metadata = pageMetadata("Agricultural Resources — Farm Lift International", "Farm Lift International is building an agricultural knowledge library. Resources will be published here as they are developed and reviewed.");

export default function Resources() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr]">
      <div>
        <Heading level={1} className="mb-4">Agricultural Resources</Heading>
        <Notice variant="info">Farm Lift International is building an agricultural knowledge library. Resources will be published here as they are developed and reviewed.</Notice>
        <p className="mt-4 text-sm leading-relaxed text-textmuted">The artwork is an original teaching illustration. It is not a published guide, field record, or Farm Lift measurement.</p>
      </div>
      <IllustrationFigure id="soilAndCrops" />
    </div>
  </Container></Section></div>;
}
