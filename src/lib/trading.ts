import { formatCurrency, formatSignedPercent, getQuoteMap } from "@/lib/market-data";
import { getSignals } from "@/lib/signals";
import { getPaperTradingSummary } from "@/server/paper-trading/store";

export type Instrument = {
  symbol: string;
  name: string;
  price: string;
  change: string;
  thesis: string;
  side: "Buy" | "Sell";
  confidence: number;
  quantity: string;
};

function suggestedQuantity(price: number | null) {
  if (!price || price <= 0) {
    return "10 shares";
  }

  const size = Math.max(5, Math.round(5000 / price));
  return `${size} shares`;
}

export async function getTradingIdeas(): Promise<Instrument[]> {
  const signals = await getSignals();
  const quotes = await getQuoteMap(signals.map((signal) => signal.symbol));

  return signals.map((signal) => {
    const quote = quotes[signal.symbol];

    return {
      symbol: signal.symbol,
      name: signal.name,
      price: formatCurrency(quote?.price ?? null),
      change: formatSignedPercent(quote?.percentChange ?? null),
      thesis: signal.summary,
      side: signal.direction === "Long" ? "Buy" : "Sell",
      confidence: signal.confidence,
      quantity: suggestedQuantity(quote?.price ?? null),
    };
  });
}

export async function findInstrument(symbol: string) {
  const ideas = await getTradingIdeas();
  return ideas.find((instrument) => instrument.symbol === symbol.toUpperCase()) ?? null;
}

export async function getTradingPageData() {
  const [instruments, paperTrading] = await Promise.all([
    getTradingIdeas(),
    getPaperTradingSummary(),
  ]);

  return {
    instruments,
    openOrders: paperTrading.openOrders,
    orderHistory: paperTrading.orderHistory,
    metrics: paperTrading.metrics,
  };
}
