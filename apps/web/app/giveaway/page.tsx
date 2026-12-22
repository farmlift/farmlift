import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";
import { PhotoFigure } from "@/app/components/PhotoFigure";

export const metadata = pageMetadata(
  "Tractor Giveaway Event Update — Farm Lift International",
  "An earlier tractor giveaway notice listed December 21 without a year. Farm Lift International has not confirmed its date or outcome."
);

export default function Giveaway() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-8 max-w-3xl">
      <p className="eyebrow mb-3 text-golddark">Event information</p>
      <Heading level={1} className="mb-3">Tractor Giveaway Update</Heading>
      <p className="text-textmuted">An earlier notice listed December 21 without a year. The date and event status have not been confirmed.</p>
    </div>
    <PhotoFigure id="0183f0e4c532d64afeccb718e2388bbe" className="mb-8 max-w-4xl" disclaimer="Illustrative reference image; not a documentary record of the giveaway." />
    <Card className="mb-6 max-w-3xl">
      <Heading level={2} className="mb-3">Current status</Heading>
      <p className="text-sm leading-relaxed text-textmuted">An earlier version of this page described a proposed giveaway of ten tractors for ten small farms in Blaine, Minnesota. The notice listed December 21 but did not specify a year. Farm Lift International has not confirmed the event date, whether it took place, who participated, or whether another event is planned. No application or selection process is currently provided here.</p>
    </Card>
    <Notice variant="info" title="Need an update?">Contact Farm Lift International directly for current event information. Do not treat this page as an open application or a promise of equipment.</Notice>
    <p className="mt-6"><Link href="/contact" className="font-semibold text-forest underline underline-offset-4">Contact Farm Lift</Link></p>
  </Container></Section></div>;
}
