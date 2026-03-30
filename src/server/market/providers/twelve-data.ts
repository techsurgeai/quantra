import type { Instrument, MarketQuote } from "@/server/market/types";

const TWELVE_DATA_BASE_URL = "https://api.twelvedata.com";
const DEFAULT_REVALIDATE_SECONDS = 60;

type TwelveDataQuoteResponse = {
  name?: string;
  close?: string;
  previous_close?: string;
  change?: string;
  percent_change?: string;
  is_market_open?: boolean;
  datetime?: string;
  timestamp?: number;
  code?: number;
  message?: string;
  status?: string;
};

type ProviderResult = {
  quote: MarketQuote | null;
  asOf: string | null;
  issue: string | null;
};

function getApiKey() {
  return process.env.TWELVE_DATA_API_KEY?.trim();
}

function toNumber(value: string | undefined) {
  if (!value) {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function buildAsOf(data: TwelveDataQuoteResponse) {
  if (typeof data.timestamp === "number") {
    return new Date(data.timestamp * 1000).toISOString();
  }

  if (typeof data.datetime === "string" && data.datetime.trim()) {
    const parsed = new Date(data.datetime);
    return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
  }

  return null;
}

export async function fetchTwelveDataQuote(instrument: Instrument): Promise<ProviderResult> {
  const apiKey = getApiKey();

  if (!apiKey) {
    return {
      quote: null,
      asOf: null,
      issue: "Missing TWELVE_DATA_API_KEY",
    };
  }

  const url = new URL("/quote", TWELVE_DATA_BASE_URL);
  url.searchParams.set("symbol", instrument.vendorSymbol);
  url.searchParams.set("apikey", apiKey);

  const response = await fetch(url.toString(), {
    next: { revalidate: DEFAULT_REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    return {
      quote: null,
      asOf: null,
      issue: `Twelve Data returned ${response.status}`,
    };
  }

  const data = (await response.json()) as TwelveDataQuoteResponse;

  if (data.status === "error" || data.code) {
    return {
      quote: null,
      asOf: null,
      issue: data.message || "Twelve Data error",
    };
  }

  return {
    quote: {
      symbol: instrument.symbol,
      name: data.name ?? instrument.name,
      price: toNumber(data.close),
      previousClose: toNumber(data.previous_close),
      change: toNumber(data.change),
      percentChange: toNumber(data.percent_change),
      isMarketOpen: typeof data.is_market_open === "boolean" ? data.is_market_open : null,
      source: "live",
    },
    asOf: buildAsOf(data),
    issue: null,
  };
}
