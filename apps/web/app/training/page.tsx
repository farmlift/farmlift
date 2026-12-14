import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata(
  "Training & Learning — Farm Lift International",
  "Planned farmer education, agricultural extension, and practical field learning from Farm Lift International."
);

const learningAreas = [
  {
    name: "Farmer education",
    description:
      "Planned learning to support farmers with practical knowledge for resilient and productive agriculture.",
  },
  {
    name: "Agricultural extension",
    description:
      "Future extension activities may connect useful agricultural guidance with the needs and experience of local farming communities.",
  },
  {
    name: "Practical field learning",
    description:
      "When resources and partnerships are in place, practical training may help farmers explore and apply relevant farming methods.",
  },
];

export default function Training() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="text-center mb-12">
            <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">
              Training & Learning
            </Heading>
            <p className="text-textmuted text-sm leading-relaxed">
              Farm Lift plans to support farmer education, agricultural extension, and practical field learning. These activities are not yet underway.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {learningAreas.map((area) => (
              <Card key={area.name}>
                <Heading level={2} className="mb-2">
                  {area.name}
                </Heading>
                <p className="text-textmuted text-sm mb-4 flex-1">
                  {area.description}
                </p>
              </Card>
            ))}
          </div>

          <Notice variant="integrity" title="Planned — not active">
            No training courses or materials are currently available. These learning areas are plans only and depend on future resources, partnerships, and programme development.
          </Notice>
        </Container>
      </Section>
    </div>
  );
}
