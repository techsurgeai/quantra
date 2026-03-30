import { cache } from "react";
import { formatCurrency, getQuoteMap, type LiveQuote } from "@/lib/market-data";

export type Signal = {
  id: string;
  symbol: string;
  name: string;
  direction: "Long" | "Short";
  confidence: number;
  entryPrice: string;
  stopLoss: string;
  takeProfit: string;
  riskReward: string;
  summary: string;
  why: string[];
  riskImpact: string[];
  source: "openai" | "market-model";
};

type SignalNarrative = Pick<Signal, "symbol" | "direction" | "confidence" | "summary" | "why" | "riskImpact">;

const signalUniverse = ["NVDA", "MSFT", "AAPL", "TSLA", "GOOGL", "AMZN", "META", "SPY", "QQQ", "XAUUSD"] as const;

function getOpenAiApiKey() {
  return process.env.OPENAI_API_KEY?.trim();
}

function getOpenAiModel() {
  return process.env.OPENAI_MODEL?.trim() || "gpt-5";
}

function toSlug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function clampConfidence(value: number) {
  return Math.max(55, Math.min(92, Math.round(value)));
}

function computeConfidence(quote: LiveQuote, direction: Signal["direction"]) {
  const move = Math.abs(quote.percentChange ?? 0);
  const liveBonus = quote.source === "live" ? 8 : 0;
  const directionalBonus = direction === "Long" ? 2 : 0;
  return clampConfidence(58 + move * 12 + liveBonus + directionalBonus);
}

function computeLevels(quote: LiveQuote, direction: Signal["direction"]) {
  const price = quote.price ?? 0;
  const stopPct = direction === "Long" ? 0.018 : 0.02;
  const targetPct = direction === "Long" ? 0.032 : 0.035;

  const stop = direction === "Long" ? price * (1 - stopPct) : price * (1 + stopPct);
  const target = direction === "Long" ? price * (1 + targetPct) : price * (1 - targetPct);

  return {
    entryPrice: formatCurrency(price),
    stopLoss: formatCurrency(stop),
    takeProfit: formatCurrency(target),
    riskReward: direction === "Long" ? "1:1.8" : "1:1.75",
  };
}

function buildFallbackNarrative(quote: LiveQuote): SignalNarrative {
  const percentMove = quote.percentChange ?? 0;
  const direction: Signal["direction"] = percentMove >= 0 ? "Long" : "Short";
  const moveText = `${Math.abs(percentMove).toFixed(2)}%`;
  const name = quote.name || quote.symbol;

  return {
    symbol: quote.symbol,
    direction,
    confidence: computeConfidence(quote, direction),
    summary:
      direction === "Long"
        ? `${name} is outperforming today, and the price action still favors upside continuation if momentum holds.`
        : `${name} is under pressure today, and the weak tape supports a defensive short-bias until buyers reclaim control.`,
    why:
      direction === "Long"
        ? [
            `${quote.symbol} is up ${moveText} on the session, which keeps short-term momentum constructive.`,
            "The move is strong enough to justify attention, but still small enough that risk controls matter.",
            quote.source === "live"
              ? "This reading is backed by the live quote feed rather than a static mock value."
              : "This analysis is using the built-in market model fallback because no live AI key is configured.",
          ]
        : [
            `${quote.symbol} is down ${moveText} on the session, showing clear relative weakness versus the broader tape.`,
            "Downside continuation is more credible when the current move is already negative and directionally clean.",
            quote.source === "live"
              ? "This reading is backed by the live quote feed rather than a static mock value."
              : "This analysis is using the built-in market model fallback because no live AI key is configured.",
          ],
    riskImpact: [
      `Entry planning should stay anchored around ${formatCurrency(quote.price)} to avoid chasing unstable movement.`,
      direction === "Long"
        ? "Long exposure would increase directional beta, so stop-loss discipline matters."
        : "Short exposure can offset some long beta, but squeezes remain a real risk.",
      quote.source === "live"
        ? "Signal confidence improves when live quotes are available, but it is still not execution advice."
        : "Configure both market-data and OpenAI keys to upgrade this from quantitative fallback to a fully AI-generated signal.",
    ],
  };
}

function buildSignalFromNarrative(quote: LiveQuote, narrative: SignalNarrative, source: Signal["source"]): Signal {
  const levels = computeLevels(quote, narrative.direction);

  return {
    id: `${toSlug(narrative.symbol)}-${narrative.direction.toLowerCase()}`,
    symbol: quote.symbol,
    name: quote.name,
    direction: narrative.direction,
    confidence: clampConfidence(narrative.confidence),
    entryPrice: levels.entryPrice,
    stopLoss: levels.stopLoss,
    takeProfit: levels.takeProfit,
    riskReward: levels.riskReward,
    summary: narrative.summary,
    why: narrative.why.slice(0, 3),
    riskImpact: narrative.riskImpact.slice(0, 3),
    source,
  };
}

function getSortedCandidateQuotes(quotes: Record<string, LiveQuote | null>) {
  return Object.values(quotes)
    .filter((quote): quote is LiveQuote => Boolean(quote?.price))
    .sort((a, b) => Math.abs(b.percentChange ?? 0) - Math.abs(a.percentChange ?? 0))
    .slice(0, 3);
}

function tryParseJson<T>(value: string): T | null {
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

function extractResponseText(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") {
    return null;
  }

  const direct = (payload as { output_text?: unknown }).output_text;
  if (typeof direct === "string" && direct.trim()) {
    return direct.trim();
  }

  const output = (payload as { output?: unknown[] }).output;
  if (!Array.isArray(output)) {
    return null;
  }

  const fragments: string[] = [];

  for (const item of output) {
    const content = (item as { content?: unknown[] }).content;
    if (!Array.isArray(content)) {
      continue;
    }

    for (const part of content) {
      const text = (part as { text?: unknown }).text;
      if (typeof text === "string" && text.trim()) {
        fragments.push(text.trim());
      }
    }
  }

  return fragments.length > 0 ? fragments.join("\n") : null;
}

async function getOpenAiNarratives(candidates: LiveQuote[]): Promise<SignalNarrative[] | null> {
  const apiKey = getOpenAiApiKey();

  if (!apiKey || candidates.length === 0) {
    return null;
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: getOpenAiModel(),
      input: [
        {
          role: "system",
          content:
            "You are a market signal analyst. Use only the supplied quote data. Return strict JSON with a top-level 'signals' array of exactly three items. Do not mention unavailable indicators, earnings, news, or volume unless present in the input. Each item must include symbol, direction, confidence, summary, why, and riskImpact.",
        },
        {
          role: "user",
          content: JSON.stringify({
            objective: "Generate three concise market-driven trading signals for a dashboard.",
            constraints: [
              "direction must be Long or Short",
              "confidence must be an integer from 0 to 100",
              "why must contain exactly 3 strings",
              "riskImpact must contain exactly 3 strings",
              "Base the analysis only on the supplied quotes",
            ],
            quotes: candidates.map((quote) => ({
              symbol: quote.symbol,
              name: quote.name,
              price: quote.price,
              previousClose: quote.previousClose,
              change: quote.change,
              percentChange: quote.percentChange,
              isMarketOpen: quote.isMarketOpen,
              source: quote.source,
            })),
            responseShape: {
              signals: [
                {
                  symbol: "string",
                  direction: "Long | Short",
                  confidence: 0,
                  summary: "string",
                  why: ["string", "string", "string"],
                  riskImpact: ["string", "string", "string"],
                },
              ],
            },
          }),
        },
      ],
    }),
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    return null;
  }

  const payload = (await response.json()) as unknown;
  const text = extractResponseText(payload);

  if (!text) {
    return null;
  }

  const parsed = tryParseJson<{ signals?: SignalNarrative[] }>(text);

  if (!parsed?.signals || !Array.isArray(parsed.signals)) {
    return null;
  }

  const validSignals = parsed.signals.filter(
    (signal): signal is SignalNarrative =>
      Boolean(
        signal &&
          typeof signal.symbol === "string" &&
          (signal.direction === "Long" || signal.direction === "Short") &&
          typeof signal.confidence === "number" &&
          typeof signal.summary === "string" &&
          Array.isArray(signal.why) &&
          Array.isArray(signal.riskImpact),
      ),
  );

  return validSignals.length > 0 ? validSignals.slice(0, 3) : null;
}

export const getSignals = cache(async () => {
  const quoteMap = await getQuoteMap([...signalUniverse]);
  const candidates = getSortedCandidateQuotes(quoteMap);

  const aiNarratives = await getOpenAiNarratives(candidates);

  if (aiNarratives) {
    const aiSignals = aiNarratives
      .map((narrative) => {
        const quote = quoteMap[narrative.symbol.toUpperCase()];
        return quote ? buildSignalFromNarrative(quote, narrative, "openai") : null;
      })
      .filter((signal): signal is Signal => Boolean(signal));

    if (aiSignals.length > 0) {
      return aiSignals;
    }
  }

  return candidates.map((quote) =>
    buildSignalFromNarrative(quote, buildFallbackNarrative(quote), "market-model"),
  );
});

export async function getSignal(id: string) {
  const signals = await getSignals();
  return signals.find((signal) => signal.id === id);
}
