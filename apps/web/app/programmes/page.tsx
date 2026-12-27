import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { programmes } from "@/lib/content/programmes";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { IllustrationFigure } from "@/app/components/IllustrationFigure";

export const metadata = pageMetadata(
  "Programmes — Farm Lift International",
  "Explore Farm Lift International's stated focus areas for farmer support, agricultural learning, appropriate technology, sustainability, finance, and markets."
, "/programmes");

export default function Programmes() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">Areas of Focus</Heading>
            <p className="text-textmuted">These pages describe areas of focus and possible approaches. They do not confirm that a service is active in a particular location.</p>
          </div>
          <div className="space-y-12">
            {programmes.map((programme, index) => (
              <article key={programme.slug} className={`programme-story ${index % 2 ? "programme-story--reverse" : ""}`}>
                <IllustrationFigure id={index % 3 === 0 ? "collaborativeLearning" : index % 3 === 1 ? "irrigationTechnology" : "soilAndCrops"} className="programme-story__figure" />
                <div className="programme-story__content">
                  <p className="eyebrow mb-3 text-golddark">Area of focus · {String(index + 1).padStart(2, "0")}</p>
                  <Link href={`/programmes/${programme.slug}`} className="inline-block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">
                    <Heading level={2} className="mb-3">{programme.title}</Heading>
                  </Link>
                  <p className="text-textmuted leading-relaxed">{programme.shortDescription}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {programme.focusAreas.map((area) => <li key={area} className="rounded-sm border border-border bg-white px-3 py-1.5 text-xs font-medium text-forest">{area}</li>)}
                  </ul>
                  <p className="mt-5 text-xs leading-relaxed text-textmuted">This page describes a focus area; it is not an application or confirmation of an active local service.</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
