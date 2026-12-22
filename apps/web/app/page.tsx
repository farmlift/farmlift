import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Button } from "@/app/components/Button";
import { Card } from "@/app/components/Card";
import { IllustrationFigure } from "@/app/components/IllustrationFigure";

export const metadata = pageMetadata(
  "Farm Lift International — Farms feed us. We lift them.",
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
      <Section bg="warmcream" py="16" className="home-hero">
        <Container>
          <div className="grid items-center gap-9 lg:grid-cols-[1fr_1fr] lg:gap-14">
            <div className="relative z-10 max-w-3xl py-4 lg:py-8">
              <Heading level={1} className="mb-6 max-w-3xl leading-[1.02]">
                Farms feed us.<br />
                We lift them.
              </Heading>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-textmuted">
                Farm Lift International focuses on practical resources, agricultural learning, appropriate technology, and stronger farm livelihoods.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" href="/programmes" size="md">Explore our work</Button>
                <Button variant="secondary" href="/contact" size="md">Talk with us about farm support</Button>
              </div>
            </div>
            <IllustrationFigure id="farmLandscape" className="home-hero__figure" />
          </div>
        </Container>
      </Section>

      <Section bg="forest" py="12">
        <Container>
          <div className="grid gap-7 text-white md:grid-cols-[.8fr_2fr] md:items-center">
            <div>
              <p className="eyebrow mb-2 text-[#f4d787]">Find your next step</p>
              <Heading level={2} className="mb-0 text-white">Ways to connect</Heading>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["Explore programmes", "/programmes", "See Farm Lift's areas of focus."],
                ["Browse resources", "/resources", "See the current status of the knowledge library."],
                ["Support Farm Lift", "/donate", "View the available one-time contribution option."],
              ].map(([title, href, description]) => <Link key={href} href={href} className="group rounded-lg border border-white/20 bg-white/5 p-4 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                <span className="block font-semibold text-white">{title}<span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">→</span></span>
                <span className="mt-1 block text-sm leading-relaxed text-white/85">{description}</span>
              </Link>)}
            </div>
          </div>
        </Container>
      </Section>

      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Heading level={2} className="mb-3 text-center mx-auto max-w-2xl">About Farm Lift</Heading>
            <p className="text-textmuted text-sm leading-relaxed">
              Based in Blaine, Minnesota, Farm Lift International focuses on practical agricultural support for small and family farms. Its stated geographic focus includes the United States and East Africa; country-level activity is not confirmed on this site.
            </p>
          </div>
          <div className="grid items-stretch gap-6 lg:grid-cols-[1.1fr_.9fr]">
            <IllustrationFigure id="collaborativeLearning" className="min-h-72" />
            <Card>
              <div className="editorial-mark mb-5" aria-hidden="true">01</div>
              <Heading level={3} className="mb-2">Farmer-led progress</Heading>
              <p className="text-textmuted text-sm leading-relaxed">Small and family farms, including women in agriculture, are central to Farm Lift’s stated focus. Farmers bring their own knowledge, experience, and plans.</p>
              <Link href="/about" className="mt-5 inline-flex font-semibold text-forest underline underline-offset-4">More about Farm Lift</Link>
            </Card>
          </div>
        </Container>
      </Section>

      <Section bg="warmcream" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={2} className="mb-3 text-center mx-auto max-w-2xl">Areas of Focus</Heading>
            <p className="text-textmuted text-sm">Stated areas of focus; these are not a claim of active operations in each location.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              { media: "irrigationTechnology" as const, title: "Practical tools and technology", focus: [focusAreas[1], focusAreas[5]] },
              { media: "soilAndCrops" as const, title: "Sustainable farming and food", focus: [focusAreas[2], focusAreas[3]] },
              { media: "collaborativeLearning" as const, title: "Farmer support and livelihoods", focus: [focusAreas[0], focusAreas[4]] },
            ].map((story) => <article key={story.title} className="focus-story">
              <IllustrationFigure id={story.media} className="focus-story__figure" />
              <div className="px-1 pt-5">
                <Heading level={3} className="mb-3">{story.title}</Heading>
                <ul className="space-y-4">
                  {story.focus.map(([title, description]) => <li key={title}>
                    <h4 className="text-sm font-semibold text-forest">{title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-textmuted">{description}</p>
                  </li>)}
                </ul>
                <Link href="/programmes" className="mt-5 inline-flex font-semibold text-forest underline underline-offset-4">View areas of focus</Link>
              </div>
            </article>)}
          </div>
        </Container>
      </Section>

      <Section bg="white" py="16">
        <Container>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <Heading level={2} className="mb-3">Mateera Watermelon Seeds</Heading>
              <p className="text-textmuted text-sm leading-relaxed mb-5">
                A product listing describes 8 oz (227 g) bags. Contact Farm Lift to confirm current product details, availability, price, and ordering terms.
              </p>
              <Link href="/products" className="font-semibold text-forest underline underline-offset-4">Product details</Link>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Event status</Heading>
              <p className="text-textmuted text-sm leading-relaxed mb-5">
                A previously listed December 21, 2026 date has passed. Farm Lift has not confirmed the event&apos;s outcome or a future date.
              </p>
              <Link href="/giveaway" className="font-semibold text-forest underline underline-offset-4">Read the event update</Link>
            </Card>
          </div>
        </Container>
      </Section>
    </div>
  );
}
