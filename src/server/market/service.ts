import { cache } from "react";
import { getFallbackQuote, getValidInstruments } from "@/server/market/instruments";
import { fetchTwelveDataQuote } from "@/server/market/providers/twelve-data";
import type { MarketQuote, QuoteSnapshot } from "@/server/market/types";

const STALE_AFTER_MS = 1000 * 60 * 5;

function isQuoteInvalid(quote: MarketQuote | null) {
  if (!quote) {
    return true;
  }

  if (quote.price === null || quote.price <= 0) {
    return true;
  }

  if (quote.previousClose !== null && quote.previousClose <= 0) {
    return true;
  }

  return false;
}

function isQuoteStale(asOf: string | null) {
  if (!asOf) {
    return false;
  }

  const ageMs = Date.now() - new Date(asOf).getTime();
  return Number.isFinite(ageMs) ? ageMs > STALE_AFTER_MS : false;
}

async function buildQuoteSnapshot(symbol: string): Promise<QuoteSnapshot | null> {
  const instrument = getValidInstruments([symbol])[0];

  if (!instrument) {
    return null;
  }

  const receivedAt = new Date().toISOString();
  const providerResult = await fetchTwelveDataQuote(instrument);
  const liveQuote = providerResult.quote;
  const liveIsInvalid = isQuoteInvalid(liveQuote);
  const fallbackQuote = getFallbackQuote(instrument.symbol);
  const quote = !liveIsInvalid && liveQuote ? liveQuote : fallbackQuote;
  const asOf = !liveIsInvalid && liveQuote ? providerResult.asOf : null;
  const stale = !liveIsInvalid && liveQuote ? isQuoteStale(providerResult.asOf) : false;

  return {
    instrument,
    quote,
    receivedAt,
    asOf,
    isStale: stale,
    health:
      quote === null
        ? "invalid"
        : liveQuote && !liveIsInvalid && !stale
          ? "healthy"
          : "degraded",
    provider: liveQuote && !liveIsInvalid ? "twelve-data" : "fallback",
    issue:
      liveQuote && !liveIsInvalid
        ? stale
          ? "Live quote is stale"
          : null
        : providerResult.issue || "Using fallback quote",
  };
}

export const getQuoteSnapshots = cache(async (symbols: string[]) => {
  const uniqueSymbols = [...new Set(symbols)];
  const snapshots = await Promise.all(uniqueSymbols.map((symbol) => buildQuoteSnapshot(symbol)));

  return uniqueSymbols.reduce<Record<string, QuoteSnapshot | null>>((acc, symbol, index) => {
    acc[symbol.toUpperCase()] = snapshots[index];
    return acc;
  }, {});
});

export async function getQuoteSnapshotList(symbols: string[]) {
  const snapshotMap = await getQuoteSnapshots(symbols);
  return Object.values(snapshotMap).filter((snapshot): snapshot is QuoteSnapshot => Boolean(snapshot));
}
