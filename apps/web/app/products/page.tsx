import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata(
  "Mateera Watermelon Seeds — Farm Lift International",
  "Information currently published about Farm Lift International's Mateera watermelon seed product and how to ask about availability."
, "/products");

export default function Products() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10 max-w-3xl">
      <p className="eyebrow mb-3 text-golddark">Product information</p>
      <Heading level={1} className="mb-3">Mateera Watermelon Seeds — Ready-to-Eat</Heading>
      <p className="text-textmuted">Roasted Mateera watermelon seeds, ready to eat, 8 oz (227 g).</p>
    </div>
    <Card className="max-w-3xl">
      <Heading level={2} className="mb-3">Published details</Heading>
      <p className="mb-5 text-sm leading-relaxed text-textmuted">Farmed in Africa, processed and packed in the United States.</p>
      <dl className="mb-6 grid gap-4 text-sm sm:grid-cols-2">
        <div><dt className="font-semibold text-forest">Shipping</dt><dd className="text-textmuted">Free US shipping; international shipping is $10.</dd></div>
        <div><dt className="font-semibold text-forest">Carriers</dt><dd className="text-textmuted">USPS, UPS or FedEx.</dd></div>
        <div><dt className="font-semibold text-forest">Estimated delivery</dt><dd className="text-textmuted">2–4 business days in Minnesota and nearby; 3–7 business days elsewhere in the US.</dd></div>
        <div><dt className="font-semibold text-forest">Orders</dt><dd className="text-textmuted">By WhatsApp or Instagram.</dd></div>
      </dl>
      <p className="text-sm leading-relaxed text-textmuted">Order by <a className="font-semibold text-forest underline underline-offset-4" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a> or <a className="font-semibold text-forest underline underline-offset-4" href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">Instagram @farmliftinternational</a>.</p>
    </Card>
    <Notice variant="info" title="Ordering information">Contact Farm Lift by WhatsApp or Instagram for current order availability. Shipping estimates are not delivery guarantees.</Notice>
  </Container></Section></div>;
}
