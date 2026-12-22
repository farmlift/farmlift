import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";

export const metadata = pageMetadata("Get Involved — Farm Lift International", "Explore Farm Lift International products, follow our public channel, or contact us about training and partnership inquiries.");

export default function GetInvolved() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <Heading level={1} className="mb-4">Get Involved</Heading>
    <p className="mb-8 max-w-2xl text-textmuted leading-relaxed">Connect with Farm Lift International through these public channels.</p>
    <div className="grid gap-6 md:grid-cols-3">
      <Card><Heading level={2} className="mb-3">Products</Heading><p className="mb-4 text-sm text-textmuted">Review the current Mateera product listing and contact Farm Lift to confirm availability and terms.</p><Link className="font-semibold text-forest underline underline-offset-4" href="/products">View product details</Link></Card>
      <Card><Heading level={2} className="mb-3">Follow Farm Lift</Heading><p className="text-sm text-textmuted"><a className="font-semibold text-forest underline underline-offset-4" href="https://www.instagram.com/farmliftinternational/">Instagram @farmliftinternational</a></p></Card>
      <Card><Heading level={2} className="mb-3">Training &amp; Partnerships</Heading><p className="mb-4 text-sm text-textmuted">Contact Farm Lift International about training and partnership inquiries.</p><Link className="font-semibold text-forest underline underline-offset-4" href="/contact">Contact us</Link></Card>
    </div>
  </Container></Section></div>;
}
