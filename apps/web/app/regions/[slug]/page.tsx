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
  return pageMetadata(`${country.name} — Farm Lift International`, "Farm Lift International works in the United States and across East Africa.");
}

export default async function CountryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = countries.find((item) => item.slug === slug);
  if (!country) notFound();

  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-6 flex items-center gap-2 text-sm text-textmuted"><Link href="/" className="hover:text-agri">Home</Link><span>/</span><Link href="/regions" className="hover:text-agri">Regions</Link><span>/</span><span className="text-forest">{country.name}</span></div>
    <Heading level={1} className="mb-4">{country.name}</Heading>
    <p className="max-w-2xl text-textmuted">Farm Lift International works in the United States and across East Africa. This page identifies a geographic reference only.</p>
  </Container></Section></div>;
}
