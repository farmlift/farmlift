import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { connection } from "next/server";
import { Suspense } from "react";
import { PayPalDonateSdkButton } from "./PayPalDonateSdkButton";
import { PayPalV6Checkout } from "./PayPalV6Checkout";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata(
  "Support Farm Lift — Farm Lift International",
  "Make a one-time USD contribution to Farm Lift International through PayPal."
, "/donate");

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
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <p className="text-lg leading-relaxed text-textdark">Farms feed communities, sustain livelihoods and strengthen food security.</p>
        <p className="mt-3 leading-relaxed text-textmuted">Your support helps advance Farm Lift International’s work with small-scale and family farmers in the United States and East Africa through farmer education, practical resources and agricultural development.</p>
      </div>
      <div className={`grid gap-6 ${enabledMode === "sandbox" ? "md:grid-cols-2" : "max-w-2xl mx-auto w-full"}`}>
        <Card>
          <Heading level={2} className="mb-2">{enabledMode === "sandbox" ? "Sandbox checkout test" : "Make a one-time contribution"}</Heading>
          <p className="text-textmuted text-sm">Choose a contribution amount in USD. PayPal displays payment methods available for your browser, location and account.</p>
          <PayPalV6Checkout mode={enabledMode} clientId={clientId} />
          {enabledMode === "live" && <div className="mt-6 border-t border-border pt-4 text-sm leading-relaxed text-textmuted">
            <p>Payments are processed through PayPal. Available payment methods depend on PayPal and may vary by location, browser and account eligibility.</p>
            <p className="mt-2">Farm Lift International LLC is a limited liability company. Contributions are not tax-deductible charitable donations.</p>
          </div>}
        </Card>
        {enabledMode === "sandbox" && <Card>
          <Heading level={2} className="mb-2">PayPal support button</Heading>
          {hostedButtonId ? (
            <PayPalDonateSdkButton hostedButtonId={hostedButtonId} />
          ) : (
            <p className="text-textmuted text-sm">Sandbox support button setup is pending. Add a sandbox hosted button ID in local environment settings to enable the SDK.</p>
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
    <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">Support Farm Lift</Heading>
    <p className="mx-auto mb-8 max-w-2xl text-center text-sm font-medium leading-relaxed text-textmuted">Farm Lift International is a corporate LLC. Contributions are not tax-deductible.</p>
    <div className="mx-auto mb-10 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold">
      <Link className="text-forest underline underline-offset-4" href="/products">Buy our products</Link>
      <a className="text-forest underline underline-offset-4" href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">Follow on Instagram</a>
      <Link className="text-forest underline underline-offset-4" href="/contact">Contact us</Link>
    </div>
    <Suspense fallback={<p className="text-center text-textmuted">Loading payment options…</p>}><DonateContent /></Suspense>
  </Container></Section></div>;
}
