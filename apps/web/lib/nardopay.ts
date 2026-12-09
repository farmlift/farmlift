/**
 * NardoPay integration point.
 *
 * Per master command §10, the API key is read server-side only and must never
 * reach the client. Endpoint, auth format and payload to be completed from
 * official NardoPay documentation (pending).
 *
 * The NardoPay API documentation has NOT been supplied. This file deliberately
 * contains no invented endpoint, header, or payload. Until documentation
 * arrives, createCheckout returns { ok: false, error: "NardoPay not configured" }
 * when the key is missing, and throws a clear error when the key is present
 * but the adapter is not yet implemented.
 */

export type PaymentIntent = {
  amountMinor: number;
  currency: string;
  description: string;
  reference: string;
};

export type PaymentResult = {
  ok: boolean;
  checkoutUrl?: string;
  error?: string;
};

export async function createCheckout(_intent: PaymentIntent): Promise<PaymentResult> {
  const apiKey = process.env.NARDOPAY_API_KEY;

  if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
    return {
      ok: false,
      error: "NardoPay not configured",
    };
  }

  throw new Error(
    "NardoPay adapter not implemented — API documentation required"
  );
}
