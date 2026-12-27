import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";

export const metadata = pageMetadata(
  "Careers and Recruitment | Farm Lift International",
  "Learn how Farm Lift International handles recruitment inquiries, screening, contracts and applicant safety."
, "/careers");

export default function Careers() {
  return <div className="flex flex-1 flex-col">
    <Section bg="white" py="16"><Container>
      <p className="eyebrow mb-3 text-golddark">Careers and recruitment</p>
      <Heading level={1} className="mb-3">Work that feeds people</Heading>
      <p className="mb-10 max-w-3xl text-textmuted">We start every application by email.</p>

      <section className="mb-12" aria-labelledby="before-apply">
        <Heading level={2} id="before-apply" className="mb-5">Before you apply</Heading>
        <div className="grid gap-5 md:grid-cols-3">
          <Card><Heading level={3} className="mb-2">Contract length</Heading><p className="text-sm leading-relaxed text-textmuted">Vacancies run for 12 to 24 months.</p></Card>
          <Card><Heading level={3} className="mb-2">Visa and work permit</Heading><p className="text-sm leading-relaxed text-textmuted">Farm Lift helps with the process only, under an agreed contract. Approval is decided by government authorities and is not guaranteed.</p></Card>
          <Card><Heading level={3} className="mb-2">Screening</Heading><p className="text-sm leading-relaxed text-textmuted">The first stage is by email. Applying does not guarantee a job.</p></Card>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="how-it-works">
          <Heading level={2} id="how-it-works" className="mb-4">How it works</Heading>
          <ol className="list-decimal space-y-3 pl-6 leading-relaxed text-textmuted">
            <li>Email your application.</li><li>We screen applications by email.</li><li>If you are shortlisted, we explain the role, location, pay and terms.</li><li>Read and agree to the written contract.</li><li>Visa and work permit processing begins.</li>
          </ol>
        </section>
        <section aria-labelledby="email-details">
          <Heading level={2} id="email-details" className="mb-4">Put in your email</Heading>
          <ul className="list-disc space-y-2 pl-6 leading-relaxed text-textmuted">
            <li>Full name, country and phone number</li><li>The kind of work you want</li><li>Farm or other work experience</li><li>Languages you speak</li><li>When you can start</li>
          </ul>
          <p className="mt-5 text-sm">Email <a className="font-semibold text-forest underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
        </section>
      </div>

      <section className="mt-12" aria-labelledby="stay-safe">
        <div className="rounded-lg border border-rust/30 bg-[#fbfaf4] p-6 md:p-8">
          <Heading level={2} id="stay-safe" className="mb-4">Stay safe</Heading>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-textmuted">
            <li>Do not email passport, ID or bank numbers at the first stage.</li>
            <li>Ask for the written contract, including every cost and who pays it, before you pay anything or travel.</li>
            <li>No one can honestly promise you a visa.</li>
            <li>Check that messages come from {siteConfig.email} or {siteConfig.phone}.</li>
          </ul>
        </div>
      </section>
      <p className="mt-8 text-xs text-textmuted">{siteConfig.ownerConfirmations.recruitmentLegalReview}. Recruitment information follows the owner-approved materials.</p>
    </Container></Section>
  </div>;
}
