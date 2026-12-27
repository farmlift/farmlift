import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { PhotoFigure } from "@/app/components/PhotoFigure";

export const metadata = pageMetadata(
  "News & Updates — Farm Lift International",
  "Current Farm Lift International product information and public updates."
, "/news");

const updates = [
  {
    title: "Now available: roasted Mateera watermelon seeds",
    detail: "See product details and contact Farm Lift to confirm availability and ordering terms.",
    href: "/products",
    link: "See details and order",
  },
  {
    title: "New: four farming guides",
    detail: "Cattle, soil, chickens and pigs, explained in plain language.",
    href: "/resources",
    link: "Browse the guides",
  },
];

export default function News() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10">
      <Heading level={1} className="mb-3">News &amp; Updates</Heading>
      <p className="max-w-2xl text-textmuted">Current updates from Farm Lift. No dates are added where the source does not provide one.</p>
    </div>
    <PhotoFigure id="013cf4851014ee5c7cff749a4216df11" className="mb-8 max-w-4xl" disclaimer="Illustrative reference image from the supplied agricultural photo collection." />
    <div className="grid max-w-4xl gap-6 md:grid-cols-2">{updates.map((item) => <Card key={item.href}>
      <Heading level={2} className="my-3">{item.title}</Heading>
      <p className="mb-5 text-sm leading-relaxed text-textmuted">{item.detail}</p>
      <Link href={item.href} className="font-semibold text-forest underline underline-offset-4">{item.link}</Link>
    </Card>)}</div>
  </Container></Section></div>;
}
