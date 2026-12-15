import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { SandboxDonationForm } from "./SandboxDonationForm";
import { connection } from "next/server";
import { Suspense } from "react";
import { PayPalDonateSdkButton } from "./PayPalDonateSdkButton";
import { PayPalV6Checkout } from "./PayPalV6Checkout";

export const metadata = pageMetadata(
  "Donate — Farm Lift International",
  "Make a one-time USD contribution to Farm Lift International through PayPal."
);

async function DonateContent() {
  await connection();
  const mode = process.env.PAYPAL_ENV;
  const enabledMode = mode === "sandbox" || mode === "live" ? mode : null;
  const clientId = enabledMode === "live"
    ? process.env.PAYPAL_CLIENT_ID_LIVE ?? process.env.PAYPAL_CLIENT_ID ?? ""
    : enabledMode === "sandbox"
      ? process.env.PAYPAL_CLIENT_ID_SANDBOX ?? process.env.PAYPAL_CLIENT_ID ?? ""
      : "";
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
          <Heading level={2} className="mb-2">{enabledMode === "sandbox" ? "Sandbox checkout test" : "One-time donation"}</Heading>
          <p className="text-textmuted text-sm">Choose a USD amount. PayPal displays methods eligible for your browser, location, and merchant account.</p>
          <PayPalV6Checkout mode={enabledMode} clientId={clientId} />
          <details className="mt-6 border-t border-border pt-4">
            <summary className="cursor-pointer font-semibold text-forest">Alternative PayPal redirect checkout</summary>
            <SandboxDonationForm mode={enabledMode} />
          </details>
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
      <p className="text-textmuted text-sm leading-relaxed text-center mb-12">The payment system is currently unavailable. Please contact us to discuss supporting Farm Lift.</p>
    </>
  );
}

export default function Donate() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">Support Farm Lift International</Heading>
    <Suspense fallback={<p className="text-center text-textmuted">Donations are not yet available.</p>}><DonateContent /></Suspense>
  </Container></Section></div>;
}
