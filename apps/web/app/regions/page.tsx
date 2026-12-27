import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { countries } from "@/lib/content/countries";

export const metadata = pageMetadata("Regions and geographic references — Farm Lift International", "Farm Lift International is based in Minnesota and lists East African countries as geographic references, not confirmed project locations.", "/regions");

export default function Regions() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10 max-w-3xl"><Heading level={1} className="mb-3">Regions</Heading><p className="text-textmuted">Farm Lift&apos;s geographic focus includes the United States and East Africa. Country entries below are geographic references and do not identify offices, staff, or specific projects.</p></div>
    <div className="grid gap-6 md:grid-cols-2">
      <Card><Heading level={2} className="mb-3">Geographic Reference</Heading><p className="mb-4 text-sm leading-relaxed text-textmuted">East Africa is a broad geographic area. The following countries are listed as geographic references only.</p><ul className="grid grid-cols-2 gap-3 text-sm">{countries.map((country) => <li key={country.slug}><Link className="text-forest underline underline-offset-4" href={`/regions/${country.slug}`}>{country.name}</Link></li>)}</ul></Card>
      <Card><Heading level={2} className="mb-3">United States</Heading><p className="text-sm leading-relaxed text-textmuted">Farm Lift International is based in Blaine, Minnesota, United States.</p></Card>
    </div>
  </Container></Section></div>;
}
