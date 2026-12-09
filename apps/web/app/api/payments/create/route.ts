import { NextResponse } from "next/server";
import { createCheckout } from "@/lib/nardopay";

type CreatePaymentBody = {
  amountMinor?: unknown;
  currency?: unknown;
  description?: unknown;
  reference?: unknown;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.length > 0;
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}

function isThreeLetterCode(value: unknown): value is string {
  return isNonEmptyString(value) && /^[A-Z]{3}$/.test(value);
}

export async function POST(req: Request) {
  let body: CreatePaymentBody;

  try {
    body = (await req.json()) as CreatePaymentBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { amountMinor, currency, description, reference } = body;

  if (!isPositiveInteger(amountMinor)) {
    return NextResponse.json(
      { error: "amountMinor must be a positive integer" },
      { status: 400 }
    );
  }

  if (!isThreeLetterCode(currency)) {
    return NextResponse.json(
      { error: "currency must be a 3-letter uppercase code" },
      { status: 400 }
    );
  }

  if (!isNonEmptyString(description)) {
    return NextResponse.json(
      { error: "description must be a non-empty string" },
      { status: 400 }
    );
  }

  if (!isNonEmptyString(reference)) {
    return NextResponse.json(
      { error: "reference must be a non-empty string" },
      { status: 400 }
    );
  }

  try {
    const result = await createCheckout({
      amountMinor,
      currency,
      description,
      reference,
    });

    if (result.ok && result.checkoutUrl) {
      return NextResponse.json({ checkoutUrl: result.checkoutUrl });
    }

    return NextResponse.json(
      { error: result.error ?? "Payment creation failed" },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: "Payment provider error" },
      { status: 503 }
    );
  }
}
