import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/app/components/Container";
import { GuideFrame } from "@/app/components/GuideFrame";
import { Section } from "@/app/components/Section";
import { pageMetadata } from "@/lib/metadata";

const guides = {
  "cattle-diseases": {
    title: "Cattle diseases: signs and prevention",
    description: "An illustrated guide to serious cattle diseases, warning signs, transmission, and prevention.",
    source: "/farmlift-website/guide-cattle.html",
  },
  "healthy-soil": {
    title: "Healthy soil: practical foundations",
    description: "An illustrated guide to soil health, assessment, and practical conservation approaches.",
    source: "/farmlift-website/guide-soil.html",
  },
  "chicken-health": {
    title: "Chicken health and flock care",
    description: "An illustrated guide to poultry health, common problems, prevention, and flock care.",
    source: "/farmlift-website/guide-chickens.html",
  },
  "pig-keeping": {
    title: "Raising healthy pigs",
    description: "A practical guide to pig housing, feeding, farrowing, piglet care, disease warnings and prevention.",
    source: "/farmlift-website/guide-pigs.html",
  },
} as const;

export function generateStaticParams() {
  return Object.keys(guides).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides[slug as keyof typeof guides];
  return guide ? pageMetadata(`${guide.title} — Farm Lift`, guide.description, `/resources/${slug}`) : {};
}

export default async function ResourceGuide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guides[slug as keyof typeof guides];
  if (!guide) notFound();

  return <div className="flex flex-1 flex-col">
    <Section bg="white" py="8"><Container>
      <nav aria-label="Breadcrumb" className="mb-4 text-sm"><Link className="text-forest underline underline-offset-4" href="/resources">Agricultural resources</Link><span aria-hidden="true"> / </span><span aria-current="page">{guide.title}</span></nav>
      <h1 className="mb-2 text-3xl font-semibold tracking-tight text-forest">{guide.title}</h1>
      <p className="max-w-3xl text-sm leading-relaxed text-textmuted">{guide.description} This educational material is provided for general learning. For animal disease concerns, contact a qualified local veterinarian or animal-health authority.</p>
    </Container></Section>
    <div className="mx-auto w-full max-w-6xl px-3 pb-12 sm:px-6">
      <GuideFrame src={guide.source} title={guide.title} />
      <p className="mt-4 text-sm text-textmuted">Having trouble with the embedded guide? <a className="font-semibold text-forest underline underline-offset-4" href={guide.source}>Open the standalone guide</a>.</p>
    </div>
  </div>;
}
