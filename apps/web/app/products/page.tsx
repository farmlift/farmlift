import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata(
  "Mateera Watermelon Seeds — Farm Lift International",
  "Information currently published about Farm Lift International's Mateera watermelon seed product and how to ask about availability."
);

export default function Products() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10 max-w-3xl">
      <p className="eyebrow mb-3 text-golddark">Product information</p>
      <Heading level={1} className="mb-3">Mateera Watermelon Seeds — Ready-to-Eat</Heading>
      <p className="text-textmuted">An 8 oz (227 g) ready-to-eat product listing.</p>
    </div>
    <Card className="max-w-3xl">
      <Heading level={2} className="mb-3">Published details</Heading>
      <p className="mb-5 text-sm leading-relaxed text-textmuted">Farmed in Africa, processed and packed in the United States, and ships across all 50 U.S. states. Product sales help fund Farm Lift&apos;s small-farm support work.</p>
      <p className="mb-2 text-sm leading-relaxed text-textmuted">There is no online cart, live inventory, or checkout on this site.</p>
      <p className="text-sm leading-relaxed text-textmuted">Order via <a className="font-semibold text-forest underline underline-offset-4" href="https://www.instagram.com/farmliftinternational/" target="_blank" rel="noreferrer">Instagram @farmliftinternational</a>. Confirm current availability and ordering terms directly.</p>
    </Card>
    <Notice variant="info" title="Ordering information">There is no online cart or checkout on this site. Contact Farm Lift through Instagram to confirm current availability and order details.</Notice>
  </Container></Section></div>;
}
