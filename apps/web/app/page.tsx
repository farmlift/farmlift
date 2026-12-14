import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Button } from "@/app/components/Button";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata(
  "Farm Lift International — Empowering Farmers. Transforming East Africa.",
  "Farm Lift International is an international agricultural development NGO focused on empowering farmers and strengthening farming communities across East Africa."
);

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="warmcream" py="20">
        <Container>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white text-golddark text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded border border-cream mb-5">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true"></span>
              Proposed &bull; Pre-operational
            </div>
            <Heading level={1} className="mb-5 leading-tight">
              Empowering Farmers.<br />
              Transforming East Africa.
            </Heading>
            <p className="text-lg text-textmuted mb-7 max-w-xl leading-relaxed">
              Farm Lift International is an international agricultural development organisation focused on farmer empowerment, agricultural education, innovation, sustainable agriculture, financial inclusion, and market access across East Africa.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" href="/about" size="md">
                About the Organisation
              </Button>
              <Button variant="secondary" href="/programmes" size="md">
                Initial Programmes
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={2} className="mb-3 text-center mx-auto max-w-2xl">
              Our Purpose
            </Heading>
            <p className="text-textmuted text-sm">
              Guiding ambitions for agricultural development across East Africa.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#9998;</div>
              <Heading level={3} className="mb-2">Mission</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                To empower farmers and strengthen agricultural communities through sustainable agricultural development, education, innovation, access to resources and strategic partnerships.
              </p>
            </Card>
            <Card>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#127775;</div>
              <Heading level={3} className="mb-2">Vision</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                A prosperous East Africa where farmers have the knowledge, resources, opportunities and support necessary to build productive, sustainable and resilient agricultural communities.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section bg="warmcream" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={2} className="mb-3 text-center mx-auto max-w-2xl">
              Development Priorities
            </Heading>
            <p className="text-textmuted text-sm">
              Planned programme areas, to be pursued as resources and partnerships are secured.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#127969;</div>
              <Heading level={3} className="mb-2">Farmer Empowerment</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Practical resources, training, agricultural support and community development initiatives for smallholder farmers.
              </p>
            </Card>
            <Card>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#128222;</div>
              <Heading level={3} className="mb-2">Agricultural Education</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Agricultural knowledge, practical training, research, skills development and modern farming education.
              </p>
            </Card>
            <Card>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#128187;</div>
              <Heading level={3} className="mb-2">Agricultural Innovation</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Appropriate technology, digital agriculture, research partnerships and modern agricultural solutions.
              </p>
            </Card>
            <Card>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#127793;</div>
              <Heading level={3} className="mb-2">Sustainable Agriculture</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Climate-smart agriculture, soil conservation, water management, environmental sustainability and resilient farming practices.
              </p>
            </Card>
            <Card>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#128184;</div>
              <Heading level={3} className="mb-2">Agricultural Finance</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Financial inclusion, agricultural enterprise development and improved access to appropriate financial services.
              </p>
            </Card>
            <Card>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#127359;</div>
              <Heading level={3} className="mb-2">Markets &amp; Value Addition</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Stronger agricultural value chains, market access, post-harvest loss reduction, processing opportunities.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={2} className="mb-3 text-center mx-auto max-w-2xl">
              Target Audiences
            </Heading>
            <p className="text-textmuted text-sm">
              Communities and partners the organisation intends to engage.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <Heading level={3} className="mb-2">Smallholder Farmers</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Farming communities across the East African region.
              </p>
            </Card>
            <Card>
              <Heading level={3} className="mb-2">Donors &amp; Foundations</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                International donors and philanthropic foundations.
              </p>
            </Card>
            <Card>
              <Heading level={3} className="mb-2">Governments &amp; Agencies</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Governments and development agencies.
              </p>
            </Card>
            <Card>
              <Heading level={3} className="mb-2">Research Institutions</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Agricultural research institutions and universities.
              </p>
            </Card>
            <Card>
              <Heading level={3} className="mb-2">Cooperatives</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Agricultural cooperatives and community organisations.
              </p>
            </Card>
            <Card>
              <Heading level={3} className="mb-2">Youth &amp; Women</Heading>
              <p className="text-textmuted text-sm leading-relaxed">
                Youth and women participating in agriculture.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section bg="forest" py="12">
        <Container>
          <Notice variant="integrity" title="Information Integrity">
            Farm Lift International is in a pre-operational stage of development. Blaine, Minnesota is a proposed headquarters location, not proof of an established legal or operational office. No registration status, tax-exempt status, founders, board members, employees, partnerships, offices, donors, beneficiaries, programme achievements or impact statistics are claimed. All programmes described are future ambitions, subject to verification, resourcing and partnership.
          </Notice>
        </Container>
      </Section>
    </div>
  );
}
