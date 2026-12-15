import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { StatusBadge } from "@/app/components/StatusBadge";

export const metadata = pageMetadata("Holiday Tractor Giveaway — Farm Lift International", "Holiday tractor giveaway: 10 tractors for 10 small farms in Blaine, Minnesota, on December 21.");

export default function Giveaway() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10 max-w-3xl"><StatusBadge variant="event">December 21</StatusBadge><Heading level={1} className="mt-4 mb-3">Holiday Tractor Giveaway</Heading><p className="text-textmuted">10 tractors for 10 small farms in Blaine, Minnesota, on December 21.</p></div>
    <Card className="max-w-3xl"><Heading level={2} className="mb-3">Event details</Heading><p className="text-sm leading-relaxed text-textmuted">The Holiday Tractor Giveaway is in Blaine, Minnesota, on December 21. This page shares the event details currently available.</p></Card>
  </Container></Section></div>;
}
