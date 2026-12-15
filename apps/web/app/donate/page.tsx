import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Button } from "@/app/components/Button";
import { Notice } from "@/app/components/Notice";
import { SandboxDonationForm } from "./SandboxDonationForm";
import { connection } from "next/server";
import { Suspense } from "react";
import { PayPalDonateSdkButton } from "./PayPalDonateSdkButton";

export const metadata = pageMetadata(
  "Donate — Farm Lift International",
  "Make a one-time USD contribution to Farm Lift International through PayPal."
);

async function DonateContent() {
  await connection();
  const mode = process.env.PAYPAL_ENV;
  const enabledMode = mode === "sandbox" || mode === "live" ? mode : null;
  const hostedButtonId = process.env.PAYPAL_DONATE_HOSTED_BUTTON_ID_SANDBOX;
  return enabledMode ? (
    <>
      <p className="text-textmuted text-sm leading-relaxed text-center mb-12">
        {enabledMode === "sandbox" ? (
          <><span className="mr-2 rounded bg-amber-100 px-2 py-1 font-semibold text-amber-900">SANDBOX TEST</span>Sandbox test mode — no real money moves.</>
        ) : (
          <><span className="mr-2 rounded bg-amber-100 px-2 py-1 font-semibold text-amber-900">LIVE PAYMENT</span>Live payment — Farm Lift International LLC. Contributions are not tax-deductible.</>
        )}
      </p>
      <div className={`grid gap-6 ${enabledMode === "sandbox" ? "md:grid-cols-2" : "max-w-2xl mx-auto w-full"}`}>
        <Card>
          <Heading level={2} className="mb-2">{enabledMode === "sandbox" ? "Sandbox Orders API test" : "One-time donation"}</Heading>
          <p className="text-textmuted text-sm">{enabledMode === "sandbox" ? "Try the PayPal Sandbox order, approval and capture flow using a Sandbox buyer account." : "Choose a USD amount and complete your contribution securely with PayPal."}</p>
          <SandboxDonationForm mode={enabledMode} />
        </Card>
        {enabledMode === "sandbox" && <Card>
          <Heading level={2} className="mb-2">PayPal Donate SDK</Heading>
          {hostedButtonId ? (
            <PayPalDonateSdkButton hostedButtonId={hostedButtonId} />
          ) : (
            <p className="text-textmuted text-sm">Sandbox Donate button setup is pending. Add a sandbox hosted button ID in local environment settings to enable the SDK.</p>
          )}
        </Card>}
      </div>
    </>
  ) : (
    <>
      <p className="text-textmuted text-sm leading-relaxed text-center mb-12">Farm Lift International is pre-operational. Donation channels will be published once the organisation is established and operational.</p>
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {["One-time donation", "Recurring donation"].map((title) => <Card key={title}>
          <Heading level={2} className="mb-2">{title}</Heading>
          <p className="text-textmuted text-sm mb-4">Donation options will be published once the organisation is established and operational.</p>
          <Button disabled size="md">Donations are not yet available</Button>
        </Card>)}
      </div>
      <Notice variant="integrity" title="Information Integrity">
        No donation platform is currently operational. No donation amounts, payment methods, or donor records exist. All fundraising capabilities are future ambitions subject to verification and partnership.
      </Notice>
    </>
  );
}

export default function Donate() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">Support Farm Lift International</Heading>
    <Suspense fallback={<p className="text-center text-textmuted">Donations are not yet available.</p>}><DonateContent /></Suspense>
  </Container></Section></div>;
}
