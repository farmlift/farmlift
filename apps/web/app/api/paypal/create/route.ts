import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { createCheckout } from "@/lib/paypal";

export async function POST(request: Request) {
  const mode = process.env.PAYPAL_ENV;
  if (mode !== "sandbox" && mode !== "live") {
    return NextResponse.json({ error: "PayPal checkout is unavailable" }, { status: 503 });
  }
  let body: { amountMinor?: unknown; paymentSource?: unknown; requestId?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (typeof body.amountMinor !== "number" || !Number.isSafeInteger(body.amountMinor) || body.amountMinor < 100 || body.amountMinor > 100000) {
    return NextResponse.json({ error: "Choose a USD amount from $1 to $1,000" }, { status: 400 });
  }
  if (body.paymentSource !== undefined && body.paymentSource !== "googlepay") {
    return NextResponse.json({ error: "Unsupported PayPal payment source" }, { status: 400 });
  }

  const origin = new URL(request.url).origin;
  try {
    const order = await createCheckout({
      amountMinor: body.amountMinor,
      currency: "USD",
      description: "Farm Lift International contribution",
      paymentSource: body.paymentSource === "googlepay" ? "googlepay" : undefined,
      returnUrl: `${origin}/donate/return`,
      cancelUrl: `${origin}/donate/cancel`,
      requestId: typeof body.requestId === "string" && /^[0-9a-f-]{36}$/i.test(body.requestId)
        ? body.requestId
        : randomUUID(),
    });
    return NextResponse.json({ orderId: order.orderId, approvalUrl: order.approvalUrl });
  } catch {
    return NextResponse.json({ error: "PayPal checkout could not be created" }, { status: 502 });
  }
}
