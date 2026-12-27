import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { countries } from "@/lib/content/countries";

export function generateStaticParams() {
  return countries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = countries.find((item) => item.slug === slug);
  if (!country) return { title: "Region Not Found" };
  return pageMetadata(`${country.name} geographic reference — Farm Lift International`, `Geographic reference for ${country.name}. This page does not confirm a Farm Lift office, staff, project, or service there.`, `/regions/${slug}`);
}

export default async function CountryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = countries.find((item) => item.slug === slug);
  if (!country) notFound();

  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-6 flex items-center gap-2 text-sm text-textmuted"><Link href="/" className="hover:text-agri">Home</Link><span>/</span><Link href="/regions" className="hover:text-agri">Regions</Link><span>/</span><span className="text-forest">{country.name}</span></div>
    <Heading level={1} className="mb-4">{country.name}</Heading>
    <section aria-labelledby="geographic-reference-heading" className="max-w-2xl">
      <h2 id="geographic-reference-heading" className="mb-2 text-xl font-semibold text-forest">Geographic reference only</h2>
      <p className="text-textmuted">{country.name} is listed as a geographic reference. This page does not confirm a Farm Lift office, staff, project, programme, or service in the country.</p>
      <Link href="/regions" className="mt-5 inline-block font-semibold text-forest underline underline-offset-4">View all regional references</Link>
    </section>
  </Container></Section></div>;
}
