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
  "Farm Lift International is reviewing information about a previously announced tractor giveaway. The event date and current status have not been officially confirmed."
);

export default function Giveaway() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-8 max-w-3xl">
      <p className="eyebrow mb-3 text-golddark">Event information</p>
      <Heading level={1} className="mb-3">Tractor Giveaway Update</Heading>
      <p className="text-textmuted">Farm Lift International is reviewing information associated with the previously announced tractor giveaway. The event date and current status have not yet been officially confirmed.</p>
    </div>
    <PhotoFigure id="0183f0e4c532d64afeccb718e2388bbe" className="mb-8 max-w-4xl" disclaimer="Illustrative reference image; not a documentary record of the giveaway." />
    <Card className="mb-6 max-w-3xl">
      <Heading level={2} className="mb-3">Current status</Heading>
      <p className="text-sm leading-relaxed text-textmuted">Farm Lift International is reviewing information associated with the previously announced tractor giveaway. The event date and current status have not yet been officially confirmed. Further information will be published through Farm Lift&apos;s official communication channels when verified. This page is not an open application, and no participant, winner, or equipment distribution has been confirmed here.</p>
    </Card>
    <Notice variant="info" title="Need an update?">Contact Farm Lift International directly for current event information. Do not treat this page as an open application or a promise of equipment.</Notice>
    <p className="mt-6"><Link href="/contact" className="font-semibold text-forest underline underline-offset-4">Contact Farm Lift</Link></p>
  </Container></Section></div>;
}
