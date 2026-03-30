import { NextResponse } from "next/server";
import { getPaperTradingSummary, submitPaperOrder } from "@/server/paper-trading/store";

export async function GET() {
  const summary = await getPaperTradingSummary();
  return NextResponse.json(summary);
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    symbol?: string;
    side?: "Buy" | "Sell";
    quantity?: number;
    type?: "Market" | "Limit";
    limitPrice?: number | null;
  };

  if (!body.symbol || !body.side || !body.quantity) {
    return NextResponse.json(
      { error: "symbol, side, and quantity are required" },
      { status: 400 },
    );
  }

  try {
    const order = await submitPaperOrder({
      symbol: body.symbol,
      side: body.side,
      quantity: body.quantity,
      type: body.type,
      limitPrice: body.limitPrice,
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to submit paper order" },
      { status: 400 },
    );
  }
}
