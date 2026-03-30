import { NextResponse } from "next/server";
import { getWatchlist, toggleWatchlistSymbol } from "@/server/paper-trading/store";

export async function GET() {
  return NextResponse.json({ watchlist: await getWatchlist() });
}

export async function POST(request: Request) {
  const body = (await request.json()) as { symbol?: string };

  if (!body.symbol) {
    return NextResponse.json({ error: "symbol is required" }, { status: 400 });
  }

  try {
    const watchlist = await toggleWatchlistSymbol(body.symbol);
    return NextResponse.json({ watchlist });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to update watchlist" },
      { status: 400 },
    );
  }
}
