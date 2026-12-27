import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata(
  "Contact Farm Lift International",
  "Contact Farm Lift International by email or use its published Instagram channel for general inquiries."
, "/contact");

export default function Contact() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">
              Get in Touch
            </Heading>
            <p className="text-textmuted">Get in touch with Farm Lift International.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <Heading level={2} className="mb-3">Email</Heading>
              <p className="mb-3 text-sm leading-relaxed text-textmuted">For general questions, training, products, or partnership inquiries:</p>
              <a className="break-all font-semibold text-forest underline underline-offset-4" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Phone and WhatsApp</Heading>
              <p className="mb-2 text-sm text-textmuted"><a className="font-semibold text-forest underline" href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>{siteConfig.phone}</a></p>
              <a className="text-sm font-semibold text-forest underline" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Address</Heading>
              <address className="not-italic text-sm text-textmuted">{siteConfig.address}</address>
              <p className="mt-3 text-xs font-semibold text-rust">Confirm address and phone before production launch.</p>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Instagram</Heading>
              <a className="text-sm font-semibold text-forest underline" href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">@farmliftinternational</a>
            </Card>
          </div>
        </Container>
      </Section>
    </div>
  );
}
