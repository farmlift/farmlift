import { pageMetadata } from "@/lib/metadata";
import { captureOrder } from "@/lib/paypal";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { connection } from "next/server";
import { Suspense } from "react";

export const metadata = pageMetadata(
  "Sandbox checkout result — Farm Lift International",
  "PayPal Sandbox donation test result. No real money is involved."
);

async function ReturnResult({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  await connection();
  const { token } = await searchParams;
  let status = "Unable to confirm the sandbox result. No real money was involved.";
  if (token && process.env.PAYPAL_ENV === "sandbox") {
    try {
      const result = await captureOrder(token);
      status = result.status === "COMPLETED"
        ? `Sandbox test completed. Reference ending ${token.slice(-6)}. No real money moved.`
        : `Sandbox test status: ${result.status}. Reference ending ${token.slice(-6)}. No real money moved.`;
    } catch {
      status = "Sandbox capture could not be confirmed. Check the PayPal Sandbox dashboard. No real money was involved.";
    }
  }
  return (
    <Section bg="white" py="16"><Container>
      <Heading level={1} className="mb-4">PayPal Sandbox return</Heading>
      <p className="text-textmuted">{status}</p>
    </Container></Section>
  );
}

export default function DonateReturn(props: { searchParams: Promise<{ token?: string }> }) {
  return <Suspense fallback={<Section bg="white" py="16"><Container><p className="text-textmuted">Checking PayPal Sandbox result…</p></Container></Section>}><ReturnResult {...props} /></Suspense>;
}
