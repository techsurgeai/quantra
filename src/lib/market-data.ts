import { cache } from "react";
import { getQuoteSnapshots } from "@/server/market/service";

export type LiveQuote = {
  symbol: string;
  name: string;
  price: number | null;
  previousClose: number | null;
  change: number | null;
  percentChange: number | null;
  isMarketOpen: boolean | null;
  source: "live" | "fallback";
};

export const getQuoteMap = cache(async (symbols: string[]) => {
  const snapshots = await getQuoteSnapshots(symbols);

  return Object.entries(snapshots).reduce<Record<string, LiveQuote | null>>((acc, [symbol, snapshot]) => {
    acc[symbol] = snapshot?.quote ?? null;
    return acc;
  }, {});
});

export async function getHeaderMarketSnapshot() {
  const snapshots = await getQuoteSnapshots(["SPY", "QQQ"]);
  const spy = snapshots.SPY;
  const qqq = snapshots.QQQ;

  return {
    marketLabel:
      spy?.quote?.isMarketOpen || qqq?.quote?.isMarketOpen
        ? "Market Open"
        : spy?.quote || qqq?.quote
          ? "Market Closed"
          : "Data Unavailable",
    indices: [
      {
        symbol: "SPY",
        percentChange: spy?.quote?.percentChange ?? 0.82,
        isLive: spy?.quote?.source === "live",
      },
      {
        symbol: "QQQ",
        percentChange: qqq?.quote?.percentChange ?? 1.24,
        isLive: qqq?.quote?.source === "live",
      },
    ],
    isLive: [spy, qqq].some((snapshot) => snapshot?.quote?.source === "live"),
  };
}

export function formatCurrency(value: number | null, maximumFractionDigits = 2) {
  if (value === null) {
    return "--";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits,
  }).format(value);
}

export function formatSignedPercent(value: number | null) {
  if (value === null) {
    return "--";
  }

  const normalized = value / 100;

  return new Intl.NumberFormat("en-US", {
    style: "percent",
    signDisplay: "always",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(normalized);
}
