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
      <Heading level={1} className="mb-3">Mateera Watermelon Seeds</Heading>
      <p className="text-textmuted">A product listing published by Farm Lift International.</p>
    </div>
    <Card className="max-w-3xl">
      <Heading level={2} className="mb-3">Published details</Heading>
      <p className="mb-5 text-sm leading-relaxed text-textmuted">The current listing describes ready-to-eat watermelon seeds in 8 oz (227 g) bags. Confirm the ingredients, package details, availability, price, shipping, and any dietary information directly with Farm Lift before ordering.</p>
      <p className="mb-2 text-sm leading-relaxed text-textmuted">There is no online cart, live inventory, or checkout on this site.</p>
      <p className="text-sm leading-relaxed text-textmuted">Product inquiries are currently directed to <a className="font-semibold text-forest underline underline-offset-4" href="https://www.instagram.com/farmliftinternational/" target="_blank" rel="noreferrer">@farmliftinternational on Instagram</a> or <a className="font-semibold text-forest underline underline-offset-4" href="mailto:farmliftinternational@gmail.com">email</a>.</p>
    </Card>
    <Notice variant="info" title="Availability and support">This page does not guarantee stock, delivery, or that a purchase funds a particular activity. Ask Farm Lift for current terms before ordering.</Notice>
  </Container></Section></div>;
}
