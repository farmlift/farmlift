import "server-only";

type PayPalMode = "sandbox" | "live";

type PayPalConfig = {
  mode: PayPalMode;
  apiBase: string;
  clientId: string;
  clientSecret: string;
};

export class PayPalRequestError extends Error {
  constructor(public readonly statusCode: number) {
    super(`PayPal request failed (${statusCode})`);
    this.name = "PayPalRequestError";
  }
}

function paypalConfig(): PayPalConfig {
  const mode = process.env.PAYPAL_ENV;
  if (mode !== "sandbox" && mode !== "live") {
    throw new Error("PAYPAL_ENV must be 'sandbox' or 'live'");
  }
  const clientId = mode === "live"
    ? process.env.PAYPAL_CLIENT_ID_LIVE ?? process.env.PAYPAL_CLIENT_ID
    : process.env.PAYPAL_CLIENT_ID_SANDBOX ?? process.env.PAYPAL_CLIENT_ID;
  const clientSecret = mode === "live"
    ? process.env.PAYPAL_CLIENT_SECRET_LIVE ?? process.env.PAYPAL_CLIENT_SECRET
    : process.env.PAYPAL_CLIENT_SECRET_SANDBOX ?? process.env.PAYPAL_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error(`PayPal ${mode} credentials are not configured`);
  }
  return {
    mode,
    apiBase: mode === "live"
      ? "https://api-m.paypal.com"
      : "https://api-m.sandbox.paypal.com",
    clientId,
    clientSecret,
  };
}

async function accessToken(config: PayPalConfig): Promise<string> {
  const { clientId, clientSecret } = config;
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const response = await fetch(`${config.apiBase}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!response.ok) throw new PayPalRequestError(response.status);
  const data = (await response.json()) as { access_token?: string };
  if (!data.access_token) throw new Error("PayPal OAuth response was incomplete");
  return data.access_token;
}

async function paypalRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const config = paypalConfig();
  const token = await accessToken(config);
  const response = await fetch(`${config.apiBase}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
    cache: "no-store",
  });
  if (!response.ok) throw new PayPalRequestError(response.status);
  return (await response.json()) as T;
}

export async function createCheckout(input: {
  amountMinor: number;
  currency: "USD";
  description: string;
  paymentSource?: "googlepay";
  returnUrl: string;
  cancelUrl: string;
  requestId: string;
}): Promise<{ orderId: string; approvalUrl: string }> {
  const config = paypalConfig();
  if (!Number.isSafeInteger(input.amountMinor) || input.amountMinor < 100) {
    throw new Error("Donation amount is invalid");
  }
  if (input.currency !== "USD") throw new Error("Only USD donations are supported");
  const amount = (input.amountMinor / 100).toFixed(2);
  const order = await paypalRequest<{
    id?: string;
    links?: Array<{ rel?: string; href?: string }>;
  }>("/v2/checkout/orders", {
    method: "POST",
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [{
        description: input.description.slice(0, 127),
        amount: { currency_code: "USD", value: amount },
      }],
      ...(input.paymentSource === "googlepay" ? {
        payment_source: {
          google_pay: {
            attributes: { verification: { method: "SCA_WHEN_REQUIRED" } },
          },
        },
      } : {}),
      application_context: {
        return_url: input.returnUrl,
        cancel_url: input.cancelUrl,
        user_action: "PAY_NOW",
      },
    }),
    headers: { "PayPal-Request-Id": input.requestId },
  });
  const approvalUrl = order.links?.find((link) => link.rel === "approve")?.href;
  if (!order.id || !approvalUrl) throw new Error("PayPal order response was incomplete");
  const parsed = new URL(approvalUrl);
  const approvedHost = config.mode === "live"
    ? ["paypal.com", "www.paypal.com"].includes(parsed.hostname)
    : ["sandbox.paypal.com", "www.sandbox.paypal.com"].includes(parsed.hostname);
  if (parsed.protocol !== "https:" || !approvedHost) {
    throw new Error("PayPal returned an invalid approval URL");
  }
  return { orderId: order.id, approvalUrl };
}

export async function captureOrder(orderId: string): Promise<{ status: string; captureId?: string }> {
  if (!/^[A-Za-z0-9-]+$/.test(orderId)) throw new Error("PayPal order reference is invalid");
  const orderPath = `/v2/checkout/orders/${encodeURIComponent(orderId)}`;
  const existing = await paypalRequest<{
    status?: string;
    purchase_units?: Array<{ payments?: { captures?: Array<{ id?: string; status?: string }> } }>;
  }>(orderPath);
  const existingCapture = existing.purchase_units?.[0]?.payments?.captures?.[0];
  if (existing.status === "COMPLETED") {
    return { status: existingCapture?.status ?? existing.status, captureId: existingCapture?.id };
  }
  if (existing.status !== "APPROVED") {
    return { status: existing.status ?? "UNKNOWN", captureId: existingCapture?.id };
  }
  const result = await paypalRequest<{
    status?: string;
    purchase_units?: Array<{ payments?: { captures?: Array<{ id?: string; status?: string }> } }>;
  }>(`${orderPath}/capture`, {
    method: "POST",
    body: "{}",
    headers: { "PayPal-Request-Id": `capture-${orderId}` },
  });
  const capture = result.purchase_units?.[0]?.payments?.captures?.[0];
  return { status: capture?.status ?? result.status ?? "UNKNOWN", captureId: capture?.id };
}

export async function verifyWebhook(): Promise<never> {
  throw new Error("PayPal webhook verification is not implemented (no public receiver)");
}
