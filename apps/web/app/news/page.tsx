import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { PhotoFigure } from "@/app/components/PhotoFigure";

export const metadata = pageMetadata(
  "News & Updates — Farm Lift International",
  "Current Farm Lift International announcements and the status of previously listed events."
);

const updates = [
  {
    title: "Tractor Giveaway: status update",
    detail: "Farm Lift International is reviewing information associated with the previously announced giveaway. The event date and current status have not yet been officially confirmed. Further information will be shared through official channels when verified.",
    href: "/giveaway",
    link: "Read the event update",
  },
  {
    title: "Mateera Watermelon Seeds",
    detail: "Product information currently published by Farm Lift International. Contact the organization to confirm availability and ordering details.",
    href: "/products",
    link: "Product details",
  },
];

export default function News() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10">
      <Heading level={1} className="mb-3">News &amp; Updates</Heading>
      <p className="max-w-2xl text-textmuted">Information currently published on the Farm Lift International website. No dated press releases are listed here.</p>
    </div>
    <PhotoFigure id="013cf4851014ee5c7cff749a4216df11" className="mb-8 max-w-4xl" disclaimer="Illustrative reference image; not a documentary record of the giveaway." />
    <div className="grid gap-6 md:grid-cols-2">{updates.map((item) => <Card key={item.href}>
      <Heading level={2} className="my-3">{item.title}</Heading>
      <p className="mb-5 text-sm leading-relaxed text-textmuted">{item.detail}</p>
      <Link href={item.href} className="font-semibold text-forest underline underline-offset-4">{item.link}</Link>
    </Card>)}</div>
  </Container></Section></div>;
}
