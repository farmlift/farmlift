import { NextResponse } from "next/server";
import { captureOrder, PayPalRequestError } from "@/lib/paypal";

export async function POST(request: Request) {
  const mode = process.env.PAYPAL_ENV;
  if (mode !== "sandbox" && mode !== "live") {
    return NextResponse.json({ error: "PayPal checkout is unavailable" }, { status: 503 });
  }

  let body: { orderId?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (typeof body.orderId !== "string" || !/^[A-Za-z0-9-]{1,64}$/.test(body.orderId)) {
    return NextResponse.json({ error: "Invalid order reference" }, { status: 400 });
  }

  try {
    const result = await captureOrder(body.orderId);
    if (result.status === "PAYER_ACTION_REQUIRED") {
      return NextResponse.json({ status: result.status, orderId: body.orderId }, { status: 422 });
    }
    if (result.status !== "COMPLETED") {
      return NextResponse.json({ status: result.status, orderId: body.orderId }, { status: 409 });
    }
    return NextResponse.json({ status: result.status, captureId: result.captureId, orderId: body.orderId });
  } catch (error) {
    const status = error instanceof PayPalRequestError ? 502 : 502;
    return NextResponse.json({ error: `PayPal capture failed (HTTP ${status})` }, { status });
  }
}
