import { NextRequest, NextResponse } from "next/server";
import { khqrpayConfig } from "@/lib/server-env";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!khqrpayConfig.apiKey) {
    return NextResponse.json(
      { ok: false, error: "missing_api_key", error_text: "KHQRPay is not configured." },
      { status: 503 },
    );
  }

  try {
    const body = await request.json();
    const amount = Number(body.amount);
    if (!Number.isFinite(amount) || amount < 0.01 || amount > 10000) {
      return NextResponse.json(
        { ok: false, error: "invalid_amount", error_text: "Amount must be between 0.01 and 10000 USD." },
        { status: 400 },
      );
    }

    const provider = khqrpayConfig.provider;
    const endpoint = `https://khqrpay.site/api/v1/${provider}/create`;
    const idempotencyKey = `portfolio-${Date.now()}-${crypto.randomUUID().replaceAll("-", "").slice(0, 18)}`;
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${khqrpayConfig.apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify({
        amount,
        ...(khqrpayConfig.webhookUrl ? { webhook: khqrpayConfig.webhookUrl } : {}),
      }),
      cache: "no-store",
    });

    const data = await upstream.json();
    if (!upstream.ok || !data.ok) {
      return NextResponse.json(data, { status: upstream.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to create KHQRPay payment", error);
    return NextResponse.json(
      { ok: false, error: "server_error", error_text: "Could not create the payment. Try again." },
      { status: 500 },
    );
  }
}
