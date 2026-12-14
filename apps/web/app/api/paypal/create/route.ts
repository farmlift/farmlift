import { NextResponse } from "next/server";
import { createCheckout } from "@/lib/paypal";

export async function POST(request: Request) {
  if (process.env.PAYPAL_ENV !== "sandbox") {
    return NextResponse.json({ error: "Sandbox checkout is unavailable" }, { status: 503 });
  }
  let body: { amountMinor?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (typeof body.amountMinor !== "number" || !Number.isSafeInteger(body.amountMinor) || body.amountMinor < 100 || body.amountMinor > 100000) {
    return NextResponse.json({ error: "Choose a USD amount from $1 to $1,000" }, { status: 400 });
  }

  const origin = new URL(request.url).origin;
  try {
    const order = await createCheckout({
      amountMinor: body.amountMinor,
      currency: "USD",
      description: "Farm Lift International sandbox donation test",
      returnUrl: `${origin}/donate/return`,
      cancelUrl: `${origin}/donate/cancel`,
    });
    return NextResponse.json({ approvalUrl: order.approvalUrl });
  } catch {
    return NextResponse.json({ error: "Sandbox checkout could not be created" }, { status: 502 });
  }
}
