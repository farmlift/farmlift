import { pageMetadata } from "@/lib/metadata";
import { captureOrder, PayPalRequestError } from "@/lib/paypal";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata = pageMetadata(
  "Payment result — Farm Lift International",
  "PayPal contribution checkout result."
, "/donate/return");

async function ReturnResult({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  await connection();
  const { token } = await searchParams;
  const mode = process.env.PAYPAL_ENV;
  const sandbox = mode === "sandbox";
  const activeMode = sandbox || mode === "live";
  let status = "Payment could not be confirmed. Please check your PayPal account before trying again.";
  if (token && activeMode) {
    try {
      const result = await captureOrder(token);
      status = sandbox
        ? result.status === "COMPLETED"
          ? `Sandbox test — no real money moved. Reference: ${token.slice(-6)}.`
          : `Sandbox test status: ${result.status}. Reference: ${token.slice(-6)}. No real money moved.`
        : result.status === "COMPLETED"
          ? `Payment confirmed. Reference: ${token.slice(-6)}.`
          : `Payment status: ${result.status}. Reference: ${token.slice(-6)}.`;
    } catch (error) {
      status = error instanceof PayPalRequestError
        ? `Payment could not be confirmed. PayPal returned HTTP ${error.statusCode}.`
        : "Payment could not be confirmed. Please check your PayPal account before trying again.";
    }
  }
  return (
    <Section bg="white" py="16"><Container>
      <Heading level={1} className="mb-4">{sandbox ? "PayPal Sandbox return" : "PayPal payment result"}</Heading>
      <p className="text-textmuted">{status}</p>
    </Container></Section>
  );
}

export default function DonateReturn(props: { searchParams: Promise<{ token?: string }> }) {
  return <Suspense fallback={<Section bg="white" py="16"><Container><p className="text-textmuted">Checking PayPal Sandbox result…</p></Container></Section>}><ReturnResult {...props} /></Suspense>;
}
