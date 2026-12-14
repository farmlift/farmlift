import "server-only";

const PAYPAL_API = "https://api-m.sandbox.paypal.com";

function sandboxCredentials() {
  if (process.env.PAYPAL_ENV !== "sandbox") {
    throw new Error("PayPal adapter refuses to run outside PAYPAL_ENV=sandbox");
  }
  const clientId = process.env.PAYPAL_CLIENT_ID_SANDBOX;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET_SANDBOX;
  if (!clientId || !clientSecret) throw new Error("PayPal sandbox credentials are not configured");
  return { clientId, clientSecret };
}

async function accessToken(): Promise<string> {
  const { clientId, clientSecret } = sandboxCredentials();
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const response = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`PayPal sandbox OAuth failed (${response.status})`);
  const data = (await response.json()) as { access_token?: string };
  if (!data.access_token) throw new Error("PayPal sandbox OAuth returned no access token");
  return data.access_token;
}

async function paypalRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await accessToken();
  const response = await fetch(`${PAYPAL_API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`PayPal sandbox request failed (${response.status})`);
  return (await response.json()) as T;
}

export async function createCheckout(input: {
  amountMinor: number;
  currency: "USD";
  description: string;
  returnUrl: string;
  cancelUrl: string;
}): Promise<{ orderId: string; approvalUrl: string }> {
  if (!Number.isSafeInteger(input.amountMinor) || input.amountMinor < 100) {
    throw new Error("Donation amount is invalid");
  }
  if (input.currency !== "USD") throw new Error("Only USD sandbox donations are supported");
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
      application_context: {
        return_url: input.returnUrl,
        cancel_url: input.cancelUrl,
        user_action: "PAY_NOW",
      },
    }),
  });
  const approvalUrl = order.links?.find((link) => link.rel === "approve")?.href;
  if (!order.id || !approvalUrl) throw new Error("PayPal sandbox order response was incomplete");
  const parsed = new URL(approvalUrl);
  if (parsed.protocol !== "https:" || !parsed.hostname.endsWith(".sandbox.paypal.com")) {
    throw new Error("PayPal returned a non-sandbox approval URL");
  }
  return { orderId: order.id, approvalUrl };
}

export async function captureOrder(orderId: string): Promise<{ status: string; captureId?: string }> {
  if (!/^[A-Za-z0-9-]+$/.test(orderId)) throw new Error("PayPal order reference is invalid");
  const result = await paypalRequest<{
    status?: string;
    purchase_units?: Array<{ payments?: { captures?: Array<{ id?: string; status?: string }> } }>;
  }>(`/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
    method: "POST",
    body: "{}",
  });
  const capture = result.purchase_units?.[0]?.payments?.captures?.[0];
  return { status: capture?.status ?? result.status ?? "UNKNOWN", captureId: capture?.id };
}

export async function verifyWebhook(): Promise<never> {
  throw new Error("PayPal webhook verification is not implemented (no public receiver)");
}
