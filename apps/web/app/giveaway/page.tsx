import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata(
  "Tractor Giveaway Event Update — Farm Lift International",
  "The previously listed December 21, 2026 date has passed. Farm Lift International has not confirmed the event outcome or a future date."
);

export default function Giveaway() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-8 max-w-3xl">
      <p className="eyebrow mb-3 text-golddark">Event information</p>
      <Heading level={1} className="mb-3">Tractor Giveaway Update</Heading>
      <p className="text-textmuted">The previously listed date of December 21, 2026 has passed.</p>
    </div>
    <Card className="mb-6 max-w-3xl">
      <Heading level={2} className="mb-3">Current status</Heading>
      <p className="text-sm leading-relaxed text-textmuted">An earlier version of this page described a proposed giveaway of ten tractors for ten small farms in Blaine, Minnesota. Farm Lift International has not confirmed on this site whether that event took place, who participated, or whether another event is planned. No application or selection process is currently provided here.</p>
    </Card>
    <Notice variant="info" title="Need an update?">Contact Farm Lift International directly for current event information. Do not treat this page as an open application or a promise of equipment.</Notice>
    <p className="mt-6"><Link href="/contact" className="font-semibold text-forest underline underline-offset-4">Contact Farm Lift</Link></p>
  </Container></Section></div>;
}
