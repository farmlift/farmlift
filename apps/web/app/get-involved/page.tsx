import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata("Get Involved — Farm Lift International", "Explore Farm Lift International products, follow our public channel, or contact us about training and partnership inquiries.", "/get-involved");

export default function GetInvolved() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <Heading level={1} className="mb-4">Get Involved</Heading>
    <p className="mb-8 max-w-2xl text-textmuted leading-relaxed">Buy, follow, learn, partner, support or say hello.</p>
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      <Card><Heading level={2} className="mb-3">Buy our seeds</Heading><p className="mb-4 text-sm text-textmuted">See the product details and ask about ordering.</p><Link className="font-semibold text-forest underline underline-offset-4" href="/products">See the product and order</Link></Card>
      <Card><Heading level={2} className="mb-3">Follow us</Heading><p className="mb-4 text-sm text-textmuted">Follow Farm Lift and share its public posts.</p><a className="font-semibold text-forest underline underline-offset-4" href="https://www.instagram.com/farmliftinternational/" target="_blank" rel="noopener noreferrer">Follow on Instagram</a></Card>
      <Card><Heading level={2} className="mb-3">Learn with us</Heading><p className="mb-4 text-sm text-textmuted">Ask about current training availability.</p><Link className="font-semibold text-forest underline underline-offset-4" href="/training">Ask about training</Link></Card>
      <Card><Heading level={2} className="mb-3">Partner</Heading><p className="mb-4 text-sm text-textmuted">Send an inquiry about collaboration.</p><Link className="font-semibold text-forest underline underline-offset-4" href="/partnerships">Send a partnership inquiry</Link></Card>
      <Card><Heading level={2} className="mb-3">Support</Heading><p className="mb-4 text-sm text-textmuted">Review the one-time contribution option and legal note.</p><Link className="font-semibold text-forest underline underline-offset-4" href="/support">Support Farm Lift</Link></Card>
      <Card><Heading level={2} className="mb-3">Say hello</Heading><p className="mb-4 text-sm text-textmuted">Message Farm Lift on WhatsApp.</p><a className="font-semibold text-forest underline underline-offset-4" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></Card>
    </div>
  </Container></Section></div>;
}
