import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Button } from "@/app/components/Button";
import { Card } from "@/app/components/Card";
import { PhotoFigure } from "@/app/components/PhotoFigure";
import { programmes } from "@/lib/content/programmes";

export const metadata = pageMetadata(
  "Farm Lift International — Farms feed us. We lift them.",
  "Farm Lift International is an agriculture support organisation based in Blaine, Minnesota, with a stated focus on small and family farms in the United States and geographic areas of interest in East Africa."
);

const programmeSummaries = [
  "Farm Lift focuses on practical support and learning for small and family farms, including women in agriculture.",
  "Farm Lift focuses on practical learning about sustainable farming, crops, poultry, and livestock.",
  "Farm Lift focuses on appropriate technology and modern agricultural approaches for small farms.",
  "Farm Lift promotes locally appropriate practices for soil health, water management, and climate resilience.",
  "Farm Lift focuses on financial inclusion and farm enterprise development.",
  "Farm Lift focuses on market access and value addition; product sales help fund small-farm support.",
] as const;

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="warmcream" py="16" className="home-hero">
        <Container>
          <div className="grid items-center gap-9 lg:grid-cols-[1fr_1fr] lg:gap-14">
            <div className="relative z-10 max-w-3xl py-4 lg:py-8">
              <Heading level={1} className="mb-6 max-w-3xl leading-[1.02]">
                Farms feed us.<br />We lift them.
              </Heading>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-textmuted">
                Farm Lift International is an agriculture support organisation based in Blaine, Minnesota. Its areas of focus include small and family farms, practical agricultural learning, and resources. East African countries listed on this website are geographic areas of interest; current services and activities should be confirmed directly with Farm Lift.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" href="/programmes" size="md">Explore our work</Button>
                <Button variant="secondary" href="/contact" size="md">Talk with us about farm support</Button>
              </div>
            </div>
            <PhotoFigure id="013cf4851014ee5c7cff749a4216df11" className="home-hero__figure" />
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
              Farm Lift International is a corporate LLC based in Blaine, Minnesota. Its stated focus includes small and family farms, including women in agriculture, food security, sustainable farming, and farm livelihoods. The United States is its base; East African countries are listed as geographic areas of interest, not confirmed project locations.
            </p>
          </div>
          <div className="grid items-stretch gap-6 lg:grid-cols-[1.1fr_.9fr]">
            <PhotoFigure id="1cfdf2751401b53eb027ed11e0aad046" className="min-h-72" />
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
              { media: "3862d8e495cf2e3662d1fc5fe6ec5ec5", title: "Farmer support & training", detail: "A stated focus on practical learning about sustainable farming, crops, poultry, and livestock for small and family farms, including women in agriculture." },
              { media: "20e6a70ed897dbf8f7ab77934574ac94", title: "Seeds & equipment access", detail: "A stated focus on access to appropriate seeds and tools for productive, sustainable farms." },
              { media: "25be4f94ac301b09ba5820c4fada12ef", title: "Product sales funding small-farm support", detail: "Sales of ready-to-eat Mateera watermelon seeds help fund Farm Lift’s small-farm work across the U.S. and East Africa." },
            ].map((story) => <article key={story.title} className="focus-story">
              <PhotoFigure id={story.media} className="focus-story__figure" />
              <div className="px-1 pt-5">
                <Heading level={3} className="mb-3">{story.title}</Heading>
                <p className="text-sm leading-relaxed text-textmuted">{story.detail}</p>
                <Link href="/programmes" className="mt-5 inline-flex font-semibold text-forest underline underline-offset-4">View areas of focus</Link>
              </div>
            </article>)}
          </div>
        </Container>
      </Section>

      <Section bg="white" py="16">
        <Container>
          <Heading level={2} className="mb-8">Programme areas</Heading>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {programmes.map((programme, index) => <Card key={programme.slug}>
              <Heading level={3} className="mb-2">{programme.title}</Heading>
              <p className="mb-4 text-sm leading-relaxed text-textmuted">{programmeSummaries[index]}</p>
              <Link href={`/programmes/${programme.slug}`} className="font-semibold text-forest underline underline-offset-4">Explore this area</Link>
            </Card>)}
          </div>
        </Container>
      </Section>

      <Section bg="white" py="16">
        <Container>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <Heading level={2} className="mb-3">Mateera Watermelon Seeds</Heading>
              <p className="text-textmuted text-sm leading-relaxed mb-5">
                Ready-to-eat watermelon seeds, 8 oz (227 g). The product listing says the seeds are farmed in Africa, processed and packed in the United States, and shipped across all 50 states. Order details are available through Instagram.
              </p>
              <Link href="/products" className="font-semibold text-forest underline underline-offset-4">View product</Link>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Holiday Tractor Giveaway</Heading>
              <p className="text-textmuted text-sm leading-relaxed mb-5">
                Farm Lift is reviewing information about the previously announced giveaway. The event date and current status have not been officially confirmed.
              </p>
              <Link href="/giveaway" className="font-semibold text-forest underline underline-offset-4">Giveaway details</Link>
            </Card>
          </div>
          <Card bg="warmcream" className="mt-6">
            <Heading level={2} className="mb-2">Support Farm Lift</Heading>
            <p className="mb-4 text-sm text-textmuted">Farm Lift International is a corporate LLC. Contributions are not tax-deductible.</p>
            <div className="flex flex-wrap gap-4"><Link href="/products" className="font-semibold text-forest underline underline-offset-4">Buy our products</Link><a href="https://www.instagram.com/farmliftinternational/" className="font-semibold text-forest underline underline-offset-4">Follow on Instagram</a><Link href="/donate" className="font-semibold text-forest underline underline-offset-4">Support online</Link></div>
          </Card>
        </Container>
      </Section>
    </div>
  );
}
