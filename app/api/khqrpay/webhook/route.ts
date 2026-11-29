import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { khqrpayConfig } from "@/lib/server-env";

export async function POST(request: NextRequest) {
  if (!khqrpayConfig.webhookSecret) {
    return new NextResponse(null, { status: 200 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get("x-webhook-signature") ?? "";
  const expected = `sha256=${crypto
    .createHmac("sha256", khqrpayConfig.webhookSecret)
    .update(rawBody)
    .digest("hex")}`;

  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    return NextResponse.json({ ok: false, error: "invalid_signature" }, { status: 401 });
  }

  return new NextResponse(null, { status: 200 });
}
