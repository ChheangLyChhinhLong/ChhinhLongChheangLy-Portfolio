import { NextRequest, NextResponse } from "next/server";
import { khqrpayConfig } from "@/lib/server-env";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id")?.trim() ?? "";
  if (!/^\d{12}$/.test(id)) {
    return NextResponse.json(
      { ok: false, error: "invalid_id", error_text: "Invalid payment id." },
      { status: 400 },
    );
  }
  if (!khqrpayConfig.apiKey) {
    return NextResponse.json(
      { ok: false, error: "missing_api_key", error_text: "KHQRPay is not configured." },
      { status: 503 },
    );
  }

  try {
    const upstream = await fetch(`https://khqrpay.site/api/v1/payment?id=${encodeURIComponent(id)}`, {
      headers: { Authorization: `Bearer ${khqrpayConfig.apiKey}` },
      cache: "no-store",
    });
    const data = await upstream.json();
    return NextResponse.json(data, { status: upstream.status });
  } catch (error) {
    console.error("Failed to read KHQRPay payment status", error);
    return NextResponse.json(
      { ok: false, error: "server_error", error_text: "Could not check payment status. Try again." },
      { status: 500 },
    );
  }
}
