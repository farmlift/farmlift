import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";
import { countries } from "@/lib/content/countries";

export const metadata = pageMetadata(
  "East African Focus — Farm Lift International",
  "Farm Lift International has an East African regional focus. The countries listed below are potential programme areas — none are active operations."
);

export default function Regions() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">
              East African Focus
            </Heading>
            <p className="text-textmuted">
              Farm Lift International has an East African regional focus. The countries listed below are potential programme areas — none are active operations.
            </p>
          </div>

          <Card bg="warmcream" shadow={false} padded={true}>
            <div className="inline-flex items-center gap-2 bg-white text-golddark text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded border border-cream mb-4">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true"></span>
              Potential Programme Areas — Not Active
            </div>
            <Heading level={2} className="mb-3">Regional Status</Heading>
            <p className="text-textmuted text-sm leading-relaxed">
              The organisation&apos;s regional approach recognises that agricultural development requires cooperation among farmers, governments, research institutions, development organisations, private-sector partners and local communities. Country-level operations and partnerships must be accurately represented according to their actual establishment and implementation status. No country office, partnership or programme is currently active.
            </p>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <Heading level={2} className="mb-3">Potential Programme Countries</Heading>
              <ul className="list-disc pl-5 text-textmuted text-sm space-y-2">
                {countries.map((country) => (
                  <li key={country.slug}>
                    <Link href={`/regions/${country.slug}`} className="hover:text-agri transition-colors">
                      {country.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-textmuted">
                Listed as potential programme areas only. Not established operations.
              </p>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Proposed Headquarters</Heading>
              <p className="text-textmuted text-sm mb-4">
                Blaine, Minnesota, United States — a proposed headquarters location, not proof of an established legal or operational office.
              </p>
              <Heading level={2} className="mb-3">Regional Approach</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Cooperation among farmers, governments, research institutions, development organisations, private-sector partners and local communities across East Africa.
              </p>
            </Card>
          </div>

          <Notice variant="integrity" title="Information Integrity">
            No country programme is active or implemented. No offices, partnerships or staff exist in any listed country. Blaine, Minnesota is a proposed headquarters location only. All regional claims are future ambitions subject to verification and establishment.
          </Notice>
        </Container>
      </Section>
    </div>
  );
}
