import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { StatusBadge } from "@/app/components/StatusBadge";

export const metadata = pageMetadata("News — Farm Lift International", "Updates about Farm Lift International's Mateera watermelon seeds and holiday tractor giveaway.");

const updates = [
  { title: "Holiday Tractor Giveaway", detail: "10 tractors for 10 small farms — Blaine, Minnesota, December 21.", href: "/giveaway", link: "Giveaway details" },
  { title: "Mateera Watermelon Seeds", detail: "Ready-to-eat watermelon (Mateera) seeds in 8 oz (227 g) bags.", href: "/products", link: "Product details" },
];

export default function News() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10"><Heading level={1} className="mb-3">News &amp; Updates</Heading><p className="max-w-2xl text-textmuted">Farm Lift International announcements and information.</p></div>
    <div className="grid gap-6 md:grid-cols-2">{updates.map((item) => <Card key={item.href}>
      {item.href === "/giveaway" && <StatusBadge variant="event">Event</StatusBadge>}
      <Heading level={2} className="my-3">{item.title}</Heading><p className="mb-5 text-sm leading-relaxed text-textmuted">{item.detail}</p>
      <Link href={item.href} className="font-semibold text-forest underline underline-offset-4">{item.link}</Link>
    </Card>)}</div>
  </Container></Section></div>;
}
