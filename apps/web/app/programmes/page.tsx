import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";
import { StatusBadge } from "@/app/components/StatusBadge";

export const metadata = pageMetadata(
  "Initial Programmes — Farm Lift International",
  "Programme areas the organisation intends to pursue. All are planned future ambitions — none are active operations, and no beneficiaries, achievements or impact statistics are claimed."
);

export default function Programmes() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">
              Initial Programmes
            </Heading>
            <p className="text-textmuted">
              Programme areas the organisation intends to pursue. All are planned future ambitions — none are active operations, and no beneficiaries, achievements or impact statistics are claimed.
            </p>
          </div>

          <Card bg="warmcream" shadow={false} padded={true}>
            <div className="inline-flex items-center gap-2 bg-white text-golddark text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded border border-cream mb-4">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true"></span>
              Planned — Not Active
            </div>
            <Heading level={2} className="mb-3">Programme Status</Heading>
            <p className="text-textmuted text-sm leading-relaxed">
              Farm Lift International is pre-operational. The programmes below are initial focus areas drawn from the organisation&apos;s core areas of focus. They will only be implemented as funding, partnerships and capacity are secured. No programme is currently operating and no beneficiary counts or impact figures exist.
            </p>
          </Card>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            <Card>
              <StatusBadge variant="planned">Planned</StatusBadge>
              <Link href="/programmes/farmer-empowerment" className="block">
                <Heading level={2} className="mb-2">Farmer Empowerment &amp; Training</Heading>
              </Link>
              <p className="text-textmuted text-sm mb-3">
                Practical resources, training, agricultural support and community development initiatives for smallholder farmers.
              </p>
              <ul className="list-disc pl-5 text-textmuted text-sm space-y-1">
                <li>Practical farming resources and training</li>
                <li>Agricultural support and community development</li>
              </ul>
            </Card>
            <Card>
              <StatusBadge variant="planned">Planned</StatusBadge>
              <Link href="/programmes/agricultural-education" className="block">
                <Heading level={2} className="mb-2">Agricultural Education</Heading>
              </Link>
              <p className="text-textmuted text-sm mb-3">
                Agricultural knowledge, practical training, research, skills development and modern farming education.
              </p>
              <ul className="list-disc pl-5 text-textmuted text-sm space-y-1">
                <li>Agricultural knowledge and skills development</li>
                <li>Modern farming education and research</li>
              </ul>
            </Card>
            <Card>
              <StatusBadge variant="planned">Planned</StatusBadge>
              <Link href="/programmes/agricultural-innovation" className="block">
                <Heading level={2} className="mb-2">Agricultural Innovation</Heading>
              </Link>
              <p className="text-textmuted text-sm mb-3">
                Appropriate technology, digital agriculture, research partnerships and modern agricultural solutions.
              </p>
              <ul className="list-disc pl-5 text-textmuted text-sm space-y-1">
                <li>Appropriate technology and digital agriculture</li>
                <li>Research partnerships</li>
              </ul>
            </Card>
            <Card>
              <StatusBadge variant="planned">Planned</StatusBadge>
              <Link href="/programmes/sustainable-agriculture" className="block">
                <Heading level={2} className="mb-2">Sustainable Agriculture &amp; Climate Resilience</Heading>
              </Link>
              <p className="text-textmuted text-sm mb-3">
                Climate-smart agriculture, soil conservation, water management, environmental sustainability and resilient farming practices.
              </p>
              <ul className="list-disc pl-5 text-textmuted text-sm space-y-1">
                <li>Climate-smart agriculture and soil conservation</li>
                <li>Water management and resilient farming</li>
              </ul>
            </Card>
            <Card>
              <StatusBadge variant="planned">Planned</StatusBadge>
              <Link href="/programmes/agricultural-finance" className="block">
                <Heading level={2} className="mb-2">Agricultural Finance &amp; Economic Empowerment</Heading>
              </Link>
              <p className="text-textmuted text-sm mb-3">
                Financial inclusion, agricultural enterprise development and improved access to appropriate financial services.
              </p>
              <ul className="list-disc pl-5 text-textmuted text-sm space-y-1">
                <li>Financial inclusion</li>
                <li>Agricultural enterprise development</li>
              </ul>
            </Card>
            <Card>
              <StatusBadge variant="planned">Planned</StatusBadge>
              <Link href="/programmes/markets-value-addition" className="block">
                <Heading level={2} className="mb-2">Markets &amp; Value Addition</Heading>
              </Link>
              <p className="text-textmuted text-sm mb-3">
                Stronger agricultural value chains, market access, post-harvest loss reduction and processing opportunities.
              </p>
              <ul className="list-disc pl-5 text-textmuted text-sm space-y-1">
                <li>Value chains and market access</li>
                <li>Post-harvest loss reduction and processing</li>
              </ul>
            </Card>
          </div>

          <div className="text-center mb-12">
            <Heading level={2} className="mb-3 text-center mx-auto max-w-2xl">
              Who Programmes Are Intended to Serve
            </Heading>
            <p className="text-textmuted">
              Intended beneficiary groups. No individuals or organisations have been enrolled, and no beneficiary statistics are claimed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="border-b border-border pb-4 last:border-b-0">
              <p className="flex items-start gap-3">
                <strong className="text-forest">Smallholder farmers</strong>
                <span className="text-textmuted text-sm">Farming households across the East African region.</span>
              </p>
            </div>
            <div className="border-b border-border pb-4 last:border-b-0">
              <p className="flex items-start gap-3">
                <strong className="text-forest">Agricultural communities</strong>
                <span className="text-textmuted text-sm">Rural communities engaged in agricultural production.</span>
              </p>
            </div>
            <div className="border-b border-border pb-4 last:border-b-0">
              <p className="flex items-start gap-3">
                <strong className="text-forest">Youth in agriculture</strong>
                <span className="text-textmuted text-sm">Young people participating in farming and agribusiness.</span>
              </p>
            </div>
            <div className="border-b border-border pb-4 last:border-b-0">
              <p className="flex items-start gap-3">
                <strong className="text-forest">Women in agriculture</strong>
                <span className="text-textmuted text-sm">Women farmers and agricultural entrepreneurs.</span>
              </p>
            </div>
            <div className="border-b border-border pb-4 last:border-b-0">
              <p className="flex items-start gap-3">
                <strong className="text-forest">Agricultural cooperatives</strong>
                <span className="text-textmuted text-sm">Farmer cooperatives and community organisations.</span>
              </p>
            </div>
            <div className="border-b-0">
              <p className="flex items-start gap-3">
                <strong className="text-forest">Volunteers and professionals</strong>
                <span className="text-textmuted text-sm">Agricultural professionals offering technical support.</span>
              </p>
            </div>
          </div>

          <Notice variant="integrity" title="Information Integrity">
            No beneficiaries have been registered or served. No programme achievements, enrolment numbers, reach figures or impact statistics are claimed. All programmes and beneficiary groups described are intended, future ambitions subject to verification, resourcing and partnership.
          </Notice>
        </Container>
      </Section>
    </div>
  );
}
