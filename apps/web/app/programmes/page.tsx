import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { programmes } from "@/lib/content/programmes";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";

export const metadata = pageMetadata(
  "Programmes — Farm Lift International",
  "Farm Lift International works with small and family farms across the United States and East Africa. Our areas of focus include farmer support, training, and agricultural livelihoods."
);

export default function Programmes() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">Areas of Focus</Heading>
            <p className="text-textmuted">Farm Lift International works with small and family farms across the United States and East Africa. Our areas of focus:</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {programmes.map((programme) => (
              <Card key={programme.slug}>
                <Link href={`/programmes/${programme.slug}`} className="block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">
                  <Heading level={2} className="mb-3">{programme.title}</Heading>
                </Link>
                <p className="text-textmuted text-sm leading-relaxed">{programme.shortDescription}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
