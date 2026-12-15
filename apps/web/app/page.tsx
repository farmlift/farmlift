import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Button } from "@/app/components/Button";
import { Card } from "@/app/components/Card";

export const metadata = pageMetadata(
  "Farm Lift International — Empowering Farmers. Transforming East Africa.",
  "Farm Lift International is an agriculture support organisation based in Blaine, Minnesota, working with small and family farms in the United States and across East Africa."
);

const focusAreas = [
  ["Farmer Support & Training", "Practical training on sustainable farming, crops, poultry, and livestock for small and family farms, including women in agriculture."],
  ["Seeds & Equipment Access", "Helping farmers obtain seeds and tools."],
  ["Food Security", "Supporting food security through work with small and family farms."],
  ["Sustainable Farming", "Supporting sustainable farming practices."],
  ["Farm Livelihoods", "Supporting farm livelihoods through training, seeds, tools, and product sales."],
  ["Agricultural Education", "Practical agricultural learning for small and family farms."],
] as const;

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="warmcream" py="20" className="home-hero">
        <Container>
          <div className="grid items-center gap-6 lg:grid-cols-[1.25fr_.75fr] lg:gap-10">
            <div className="relative z-10 max-w-3xl py-4 lg:py-8">
              <Heading level={1} className="mb-6 max-w-3xl leading-[1.02]">
                Empowering Farmers.<br />
                Transforming East Africa.
              </Heading>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-textmuted">
                Farm Lift International is an agriculture support organisation based in Blaine, Minnesota, working with small and family farms across the United States and East Africa.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" href="/about" size="md">About Farm Lift</Button>
                <Button variant="secondary" href="/programmes" size="md">Explore Our Work</Button>
              </div>
            </div>
            <div className="home-hero__art hidden lg:block" aria-hidden="true">
              <div className="home-hero__grid" />
              <div className="home-hero__orbit" />
              <div className="home-hero__monogram">FL</div>
              <span className="absolute bottom-[13%] left-[6%] h-3 w-3 rounded-full bg-gold" />
              <span className="absolute right-[8%] top-[18%] h-2 w-2 rounded-full bg-forest/50" />
            </div>
          </div>
        </Container>
      </Section>

      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Heading level={2} className="mb-3 text-center mx-auto max-w-2xl">About Farm Lift</Heading>
            <p className="text-textmuted text-sm leading-relaxed">
              Farm Lift International is a corporate LLC based in Blaine, Minnesota, working with small and family farms in the United States and across East Africa through farmer training, seed and equipment access, and product sales that fund small-farm support.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <div className="editorial-mark mb-5" aria-hidden="true">01</div>
              <Heading level={3} className="mb-2">Who We Work With</Heading>
              <p className="text-textmuted text-sm leading-relaxed">Small and family farms, including women in agriculture.</p>
            </Card>
            <Card>
              <div className="editorial-mark mb-5" aria-hidden="true">02</div>
              <Heading level={3} className="mb-2">What We Focus On</Heading>
              <p className="text-textmuted text-sm leading-relaxed">Food security, sustainable farming, and farm livelihoods.</p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section bg="warmcream" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={2} className="mb-3 text-center mx-auto max-w-2xl">Areas of Focus</Heading>
            <p className="text-textmuted text-sm">Areas of focus across the United States and East Africa.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map(([title, description], index) => (
              <Card key={title}>
                <div className="editorial-mark mb-5" aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
                <Heading level={3} className="mb-2">{title}</Heading>
                <p className="text-textmuted text-sm leading-relaxed">{description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section bg="white" py="16">
        <Container>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <Heading level={2} className="mb-3">Mateera Watermelon Seeds</Heading>
              <p className="text-textmuted text-sm leading-relaxed mb-5">
                Ready-to-eat 8 oz (227 g) bags. Farmed in Africa, processed and packed in the United States, and shipped across all 50 U.S. states. Product sales help fund small-farm support.
              </p>
              <Link href="/products" className="font-semibold text-forest underline underline-offset-4">Product details</Link>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Holiday Tractor Giveaway</Heading>
              <p className="text-textmuted text-sm leading-relaxed mb-5">
                10 tractors for 10 small farms in Blaine, Minnesota, on December 21.
              </p>
              <Link href="/giveaway" className="font-semibold text-forest underline underline-offset-4">Giveaway details</Link>
            </Card>
          </div>
        </Container>
      </Section>
    </div>
  );
}
