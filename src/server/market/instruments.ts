import type { Instrument, MarketQuote } from "@/server/market/types";

const instrumentCatalog: Instrument[] = [
  { symbol: "AAPL", name: "Apple", assetType: "equity", exchange: "NASDAQ", currency: "USD", vendorSymbol: "AAPL" },
  { symbol: "MSFT", name: "Microsoft", assetType: "equity", exchange: "NASDAQ", currency: "USD", vendorSymbol: "MSFT" },
  { symbol: "NVDA", name: "NVIDIA", assetType: "equity", exchange: "NASDAQ", currency: "USD", vendorSymbol: "NVDA" },
  { symbol: "GOOGL", name: "Alphabet", assetType: "equity", exchange: "NASDAQ", currency: "USD", vendorSymbol: "GOOGL" },
  { symbol: "AMZN", name: "Amazon", assetType: "equity", exchange: "NASDAQ", currency: "USD", vendorSymbol: "AMZN" },
  { symbol: "TSLA", name: "Tesla", assetType: "equity", exchange: "NASDAQ", currency: "USD", vendorSymbol: "TSLA" },
  { symbol: "META", name: "Meta", assetType: "equity", exchange: "NASDAQ", currency: "USD", vendorSymbol: "META" },
  { symbol: "SPY", name: "S&P 500 ETF", assetType: "etf", exchange: "NYSEARCA", currency: "USD", vendorSymbol: "SPY" },
  { symbol: "QQQ", name: "Nasdaq 100 ETF", assetType: "etf", exchange: "NASDAQ", currency: "USD", vendorSymbol: "QQQ" },
  { symbol: "XAUUSD", name: "Gold Spot", assetType: "commodity", exchange: "OTC", currency: "USD", vendorSymbol: "XAU/USD" },
];

const fallbackQuotes: Record<string, Omit<MarketQuote, "symbol">> = {
  AAPL: { name: "Apple", price: 214.32, previousClose: 212.08, change: 2.24, percentChange: 1.06, isMarketOpen: false, source: "fallback" },
  MSFT: { name: "Microsoft", price: 428.74, previousClose: 425.41, change: 3.33, percentChange: 0.78, isMarketOpen: false, source: "fallback" },
  NVDA: { name: "NVIDIA", price: 942.15, previousClose: 931.72, change: 10.43, percentChange: 1.12, isMarketOpen: false, source: "fallback" },
  GOOGL: { name: "Alphabet", price: 171.28, previousClose: 172.6, change: -1.32, percentChange: -0.76, isMarketOpen: false, source: "fallback" },
  AMZN: { name: "Amazon", price: 186.41, previousClose: 184.97, change: 1.44, percentChange: 0.78, isMarketOpen: false, source: "fallback" },
  TSLA: { name: "Tesla", price: 178.63, previousClose: 181.92, change: -3.29, percentChange: -1.81, isMarketOpen: false, source: "fallback" },
  META: { name: "Meta", price: 503.89, previousClose: 498.61, change: 5.28, percentChange: 1.06, isMarketOpen: false, source: "fallback" },
  SPY: { name: "S&P 500 ETF", price: 521.47, previousClose: 517.23, change: 4.24, percentChange: 0.82, isMarketOpen: false, source: "fallback" },
  QQQ: { name: "Nasdaq 100 ETF", price: 447.81, previousClose: 442.33, change: 5.48, percentChange: 1.24, isMarketOpen: false, source: "fallback" },
  XAUUSD: { name: "Gold Spot", price: 2348.4, previousClose: 2338.1, change: 10.3, percentChange: 0.44, isMarketOpen: true, source: "fallback" },
};

const instrumentMap = new Map(instrumentCatalog.map((instrument) => [instrument.symbol, instrument]));

export function normalizeSymbol(symbol: string) {
  return symbol.trim().toUpperCase();
}

export function getInstrument(symbol: string) {
  return instrumentMap.get(normalizeSymbol(symbol)) ?? null;
}

export function getFallbackQuote(symbol: string): MarketQuote | null {
  const normalized = normalizeSymbol(symbol);
  const fallback = fallbackQuotes[normalized];

  if (!fallback) {
    return null;
  }

  return {
    symbol: normalized,
    ...fallback,
  };
}

export function getValidInstruments(symbols: string[]) {
  return [...new Set(symbols.map(normalizeSymbol))]
    .map((symbol) => getInstrument(symbol))
    .filter((instrument): instrument is Instrument => Boolean(instrument));
}
