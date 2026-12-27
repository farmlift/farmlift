import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";

export const metadata = pageMetadata(
  "Support Farm Lift International",
  "Support Farm Lift International through the published PayPal payment page. Contributions are not tax-deductible."
, "/support");

export default function Support() {
  return <div className="flex flex-1 flex-col">
    <Section bg="white" py="16"><Container>
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-3 text-golddark">Support Farm Lift</p>
        <Heading level={1} className="mb-4">Help lift a farming family</Heading>
        <p className="mb-8 leading-relaxed text-textmuted">A one-time contribution through PayPal supports our small-farm work, including help for farmers in East Africa.</p>
        <Card className="text-left">
          <p className="mb-5 text-sm leading-relaxed text-textmuted">{siteConfig.legalNote} Available payment methods depend on your location and account.</p>
          <a className="inline-flex min-h-11 items-center justify-center rounded-md bg-forest px-5 font-semibold text-white underline-offset-4 hover:bg-[#10552a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2" href={siteConfig.support} target="_blank" rel="noopener noreferrer">Open PayPal support page</a>
          <p className="mt-4 text-sm text-textmuted">Questions? <a className="font-semibold text-forest underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
        </Card>
      </div>
    </Container></Section>
  </div>;
}
