import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";

export const metadata = pageMetadata("Mateera Watermelon Seeds — Farm Lift International", "Ready-to-eat 8 oz (227 g) bags of watermelon (Mateera) seeds, farmed in Africa, processed and packed in the United States, and shipped across all 50 U.S. states.");

export default function Products() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10 max-w-3xl"><Heading level={1} className="mb-3">Mateera Watermelon Seeds</Heading><p className="text-textmuted">Ready-to-eat watermelon (Mateera) seeds.</p></div>
    <Card className="max-w-3xl">
      <p className="mb-5 leading-relaxed text-textmuted">Available in 8 oz (227 g) bags. Farmed in Africa and processed and packed in the United States. Ships across all 50 U.S. states. Product sales help fund small-farm support.</p>
      <p className="text-sm text-textmuted">For product inquiries and orders, contact <a className="font-semibold text-forest underline underline-offset-4" href="https://www.instagram.com/farmliftinternational/">@farmliftinternational on Instagram</a>.</p>
    </Card>
  </Container></Section></div>;
}
