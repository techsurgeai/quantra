import { NextResponse } from "next/server";
import { getQuoteSnapshotList } from "@/server/market/service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbolsParam = searchParams.get("symbols") ?? "";
  const symbols = symbolsParam
    .split(",")
    .map((symbol) => symbol.trim())
    .filter(Boolean);

  if (symbols.length === 0) {
    return NextResponse.json(
      {
        error: "Provide at least one symbol using ?symbols=AAPL,MSFT",
      },
      { status: 400 },
    );
  }

  const snapshots = await getQuoteSnapshotList(symbols);

  return NextResponse.json({
    snapshots,
    requestedSymbols: symbols,
    returnedSymbols: snapshots.map((snapshot) => snapshot.instrument.symbol),
    liveCount: snapshots.filter((snapshot) => snapshot.quote?.source === "live").length,
    degradedCount: snapshots.filter((snapshot) => snapshot.health !== "healthy").length,
    generatedAt: new Date().toISOString(),
  });
}
