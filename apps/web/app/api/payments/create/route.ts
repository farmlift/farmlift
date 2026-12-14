import { NextResponse } from "next/server";

export async function POST(req: Request) {
  void req;
  return NextResponse.json({ error: "This legacy payment endpoint is disabled" }, { status: 410 });
}
