import Link from "next/link";
import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { HomeSlider } from "@/app/components/HomeSlider";
import { Card } from "@/app/components/Card";
import { PhotoFigure } from "@/app/components/PhotoFigure";
import { programmes } from "@/lib/content/programmes";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata(
  "Farm Lift International — Farms feed us. We lift them.",
  "Farm Lift International is an agriculture support organisation based in Blaine, Minnesota, with a stated focus on small and family farms in the United States and geographic areas of interest in East Africa.",
  "/"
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
      <HomeSlider />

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

      <Section bg="warmcream" py="16">
        <Container>
          <Heading level={2} className="mb-3">Farm Lift videos</Heading>
          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-textmuted">Illustrative farming videos from the supplied reference collection.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Tractor in a field", src: "/farmlift-website/assets/tractors.mp4", poster: "/farmlift-website/images/poster-tractors.jpg" },
              { title: "Calf in a farm setting", src: "/farmlift-website/assets/calf.mp4", poster: "/farmlift-website/images/poster-calf.jpg" },
              { title: "Hay field", src: "/farmlift-website/assets/hay-field.mp4", poster: "/farmlift-website/images/poster-hay-field.jpg" },
            ].map((video) => <figure key={video.src} className="min-w-0">
              <video className="aspect-[9/16] w-full rounded-lg bg-black object-cover" controls preload="none" playsInline poster={video.poster} aria-label={video.title}>
                <source src={video.src} type="video/mp4" />
              </video>
              <figcaption className="mt-2 text-sm text-textmuted">Illustrative photo/video: {video.title}.</figcaption>
            </figure>)}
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

      <Section bg="warmcream" py="16">
        <Container>
          <Heading level={2} className="mb-3">Farming guides</Heading>
          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-textmuted">Illustrated learning guides for cattle, soil, chickens and pigs. Animal health information is educational and does not replace advice from a qualified local veterinarian.</p>
          <div className="grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <Card className="overflow-hidden p-0">
              <figure className="illustration-figure rounded-none border-0 shadow-none">
                <Image src="/farmlift-website/images/herd.jpg" alt="Cattle in a field" width={736} height={981} sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw" className="illustration-figure__image" />
                <figcaption>Illustrative reference photo; not a confirmed Farm Lift project image.</figcaption>
              </figure>
              <div className="p-5"><Heading level={3} className="mb-2">Cattle diseases</Heading><p className="mb-4 text-sm leading-relaxed text-textmuted">Warning signs, prevention and when to contact a veterinarian.</p><Link className="font-semibold text-forest underline underline-offset-4" href="/resources/cattle-diseases">Read the cattle guide</Link></div>
            </Card>
            <Card className="overflow-hidden p-0"><PhotoFigure id="3862d8e495cf2e3662d1fc5fe6ec5ec5" className="rounded-none border-0 shadow-none" /><div className="p-5"><Heading level={3} className="mb-2">Healthy soil</Heading><p className="mb-4 text-sm leading-relaxed text-textmuted">Simple observations and practical habits for building soil health.</p><Link className="font-semibold text-forest underline underline-offset-4" href="/resources/healthy-soil">Read the soil guide</Link></div></Card>
            <Card className="overflow-hidden p-0"><PhotoFigure id="1c45d4fd502e084a2ea51c2fe016d195" className="rounded-none border-0 shadow-none" /><div className="p-5"><Heading level={3} className="mb-2">Chicken health</Heading><p className="mb-4 text-sm leading-relaxed text-textmuted">Flock care, disease warnings and prevention guidance.</p><Link className="font-semibold text-forest underline underline-offset-4" href="/resources/chicken-health">Read the chicken guide</Link></div></Card>
            <Card className="overflow-hidden p-0"><PhotoFigure id="314fb5c4221f39a669210644f2b7e6b7" className="rounded-none border-0 shadow-none" /><div className="p-5"><Heading level={3} className="mb-2">Pig keeping</Heading><p className="mb-4 text-sm leading-relaxed text-textmuted">Housing, feeding, piglets and disease warnings.</p><Link className="font-semibold text-forest underline underline-offset-4" href="/resources/pig-keeping">Read the pig guide</Link></div></Card>
          </div>
        </Container>
      </Section>

      <Section bg="white" py="16">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <Heading level={2} className="mb-3">Mateera Watermelon Seeds</Heading>
              <p className="text-textmuted text-sm leading-relaxed mb-5">
                Roasted Mateera watermelon seeds, ready to eat, 8 oz (227 g). Farmed in Africa and processed and packed in the United States. Free US shipping and international shipping for $10. Order by WhatsApp or Instagram.
              </p>
              <Link href="/products" className="font-semibold text-forest underline underline-offset-4">View product</Link>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Agricultural Knowledge Centre</Heading>
              <p className="text-textmuted text-sm leading-relaxed mb-5">
                Browse practical learning guides on cattle health, chicken health, healthy soil, and pig keeping.
              </p>
              <Link href="/resources" className="font-semibold text-forest underline underline-offset-4">Explore agricultural resources</Link>
            </Card>
          </div>
          <Card bg="warmcream" className="mt-6">
            <Heading level={2} className="mb-2">Support Farm Lift</Heading>
            <p className="mb-4 text-sm text-textmuted">Farm Lift International is a corporate LLC. Contributions are not tax-deductible.</p>
            <div className="flex flex-wrap gap-4"><Link href="/products" className="font-semibold text-forest underline underline-offset-4">Buy our products</Link><a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline underline-offset-4">Follow on Instagram</a><Link href="/support" className="font-semibold text-forest underline underline-offset-4">Support online</Link></div>
          </Card>
        </Container>
      </Section>
      <Section bg="forest" py="12">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div><p className="eyebrow mb-2 text-background">Get in touch</p><Heading level={2} className="mb-0 text-white">Talk with Farm Lift</Heading></div>
            <Link href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-md bg-gold px-5 font-semibold text-deep-green hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-forest">Contact Farm Lift</Link>
          </div>
        </Container>
      </Section>
    </div>
  );
}
