export type Instrument = {
  symbol: string;
  name: string;
  assetType: "equity" | "etf" | "commodity" | "forex";
  exchange: string;
  currency: string;
  vendorSymbol: string;
};

export type MarketQuote = {
  symbol: string;
  name: string;
  price: number | null;
  previousClose: number | null;
  change: number | null;
  percentChange: number | null;
  isMarketOpen: boolean | null;
  source: "live" | "fallback";
};

export type QuoteHealth = "healthy" | "degraded" | "invalid";

export type QuoteSnapshot = {
  instrument: Instrument;
  quote: MarketQuote | null;
  receivedAt: string;
  asOf: string | null;
  isStale: boolean;
  health: QuoteHealth;
  provider: string;
  issue: string | null;
};
