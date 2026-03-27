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
};

export const signals: Signal[] = [
  {
    id: "nvda-long",
    symbol: "NVDA",
    name: "NVIDIA Corp.",
    direction: "Long",
    confidence: 84,
    entryPrice: "$538.45",
    stopLoss: "$525.00",
    takeProfit: "$565.00",
    riskReward: "1:2.0",
    summary: "Strong earnings follow-through and institutional accumulation keep the momentum profile constructive.",
    why: [
      "AI detected persistent semiconductor leadership with strong relative strength versus the broader market.",
      "Volume expansion suggests institutional participation rather than thin retail-driven momentum.",
      "Recent earnings and guidance continue to support the trend instead of fading it.",
    ],
    riskImpact: [
      "This trade would use 2.2% of current buying power.",
      "Sector concentration in technology rises but remains within the configured limit.",
      "Daily loss rules stay intact if the stop-loss is honored.",
    ],
  },
  {
    id: "xauusd-long",
    symbol: "XAUUSD",
    name: "Gold",
    direction: "Long",
    confidence: 91,
    entryPrice: "$2,341.50",
    stopLoss: "$2,320.00",
    takeProfit: "$2,380.00",
    riskReward: "1:1.8",
    summary: "Macro stress and strong buy volume keep the metals setup biased upward.",
    why: [
      "Geopolitical stress is reinforcing defensive flows into gold.",
      "Buy volume is materially above average and momentum indicators remain supportive.",
      "The setup aligns with the portfolio's defensive hedge logic.",
    ],
    riskImpact: [
      "The position improves diversification away from concentrated tech exposure.",
      "Commodity exposure rises but remains inside portfolio policy.",
      "Stop-loss distance keeps the trade within acceptable loss tolerance.",
    ],
  },
  {
    id: "tsla-short",
    symbol: "TSLA",
    name: "Tesla Inc.",
    direction: "Short",
    confidence: 72,
    entryPrice: "$182.30",
    stopLoss: "$190.00",
    takeProfit: "$168.00",
    riskReward: "1:1.9",
    summary: "Overbought momentum and weakening structure create a cautious short-bias setup.",
    why: [
      "RSI remains extended and bearish divergence is building on higher timeframes.",
      "Resistance near recent highs has held while volume has started to weaken.",
      "The setup fits a mean-reversion trade rather than a momentum continuation.",
    ],
    riskImpact: [
      "Short exposure offsets some existing long beta in the portfolio.",
      "Volatility is elevated, so position size should stay moderate.",
      "If the stop-loss is hit, the trade remains within the daily drawdown cap.",
    ],
  },
];

export function getSignal(id: string) {
  return signals.find((signal) => signal.id === id);
}
