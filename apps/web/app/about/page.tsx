import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";
import { IllustrationFigure } from "@/app/components/IllustrationFigure";

export const metadata = pageMetadata(
  "About Farm Lift International",
  "Learn about Farm Lift International, its founder Alice Massey, its Blaine, Minnesota base, and stated agricultural focus."
);

export default function About() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">
              About Farm Lift International
            </Heading>
            <p className="text-textmuted">
              Farm Lift International is a Minnesota-based agricultural support organization focused on small and family farms.
            </p>
          </div>

          <div className="grid items-stretch gap-6 mb-12 lg:grid-cols-[.9fr_1.1fr]">
            <IllustrationFigure id="irrigationTechnology" className="min-h-72" />
            <div className="grid gap-6 sm:grid-cols-2">
            <Card>
              <Heading level={2} className="mb-2">Our Focus</Heading>
              <ul className="list-disc pl-5 text-textmuted text-sm leading-relaxed space-y-2">
                <li>Food security</li>
                <li>Sustainable farming</li>
                <li>Farm livelihoods</li>
              </ul>
            </Card>
            <Card>
              <Heading level={2} className="mb-2">Our Work</Heading>
              <ul className="list-disc pl-5 text-textmuted text-sm leading-relaxed space-y-2">
                <li>Farmer support and practical training</li>
                <li>Agricultural technology, resources, seeds, and equipment access</li>
                <li>Product sales that help fund small-farm support</li>
              </ul>
            </Card>
            </div>
          </div>

          <Card className="mb-8">
            <Heading level={2} className="mb-2">Founder</Heading>
            <p className="text-sm leading-relaxed text-textmuted">Farm Lift International was founded by Alice Massey.</p>
          </Card>

          <Card bg="warmcream" shadow={false} padded>
            <Heading level={2} className="mb-3">Organisation Details</Heading>
            <ul className="list-disc pl-5 text-textmuted text-sm space-y-2">
              <li><strong>Legal form:</strong> Corporate LLC</li>
              <li><strong>Based in:</strong> Blaine, Minnesota, United States</li>
              <li><strong>Geographic scope:</strong> United States and across East Africa</li>
              <li><strong>Farm support:</strong> Small and family farms, including women in agriculture</li>
            </ul>
          </Card>

          <Notice variant="info" title="Farms feed us. We lift them.">
            Farm Lift International focuses on practical training, agricultural technology and resources, and access to seeds and equipment. Specific services and outcomes are described only where they are verified.
          </Notice>
        </Container>
      </Section>
    </div>
  );
}
