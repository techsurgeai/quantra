import { promises as fs } from "fs";
import path from "path";
import { getInstrument } from "@/server/market/instruments";
import { getQuoteSnapshots } from "@/server/market/service";

export type PaperOrder = {
  id: string;
  symbol: string;
  side: "Buy" | "Sell";
  type: "Market" | "Limit";
  quantity: number;
  limitPrice: number | null;
  status: "Working" | "Filled" | "Rejected" | "Cancelled";
  submittedAt: string;
  averagePrice: number | null;
};

type PaperTradingStore = {
  watchlist: string[];
  paperOrders: PaperOrder[];
};

const storePath = path.join(process.cwd(), "data", "paper-trading.json");

function defaultStore(): PaperTradingStore {
  return {
    watchlist: ["AAPL", "MSFT", "NVDA", "SPY"],
    paperOrders: [],
  };
}

async function readStore(): Promise<PaperTradingStore> {
  try {
    const raw = await fs.readFile(storePath, "utf8");
    return JSON.parse(raw) as PaperTradingStore;
  } catch {
    return defaultStore();
  }
}

async function writeStore(store: PaperTradingStore) {
  await fs.writeFile(storePath, JSON.stringify(store, null, 2));
}

function nextOrderId(existing: PaperOrder[]) {
  const numericIds = existing
    .map((order) => Number(order.id.replace("PPR-", "")))
    .filter((value) => Number.isFinite(value));
  const next = (numericIds.length > 0 ? Math.max(...numericIds) : 1000) + 1;
  return `PPR-${next}`;
}

export async function getPaperTradingStore() {
  return readStore();
}

export async function getWatchlist() {
  const store = await readStore();
  return store.watchlist;
}

export async function toggleWatchlistSymbol(symbol: string) {
  const instrument = getInstrument(symbol);

  if (!instrument) {
    throw new Error(`Unsupported symbol: ${symbol}`);
  }

  const store = await readStore();
  const exists = store.watchlist.includes(instrument.symbol);
  const watchlist = exists
    ? store.watchlist.filter((item) => item !== instrument.symbol)
    : [...store.watchlist, instrument.symbol];

  const nextStore = { ...store, watchlist };
  await writeStore(nextStore);
  return watchlist;
}

export async function submitPaperOrder(input: {
  symbol: string;
  side: "Buy" | "Sell";
  quantity: number;
  type?: "Market" | "Limit";
  limitPrice?: number | null;
}) {
  const instrument = getInstrument(input.symbol);

  if (!instrument) {
    throw new Error(`Unsupported symbol: ${input.symbol}`);
  }

  const quantity = Math.max(1, Math.floor(input.quantity));
  const type = input.type ?? "Market";
  const limitPrice = type === "Limit" ? input.limitPrice ?? null : null;
  const snapshots = await getQuoteSnapshots([instrument.symbol]);
  const liveQuote = snapshots[instrument.symbol]?.quote;

  if (!liveQuote?.price) {
    throw new Error(`No quote available for ${instrument.symbol}`);
  }

  const status =
    type === "Market"
      ? "Filled"
      : limitPrice === null
        ? "Rejected"
        : "Working";

  const order: PaperOrder = {
    id: nextOrderId((await readStore()).paperOrders),
    symbol: instrument.symbol,
    side: input.side,
    type,
    quantity,
    limitPrice,
    status,
    submittedAt: new Date().toISOString(),
    averagePrice: status === "Filled" ? liveQuote.price : null,
  };

  const store = await readStore();
  const nextStore = {
    ...store,
    paperOrders: [order, ...store.paperOrders],
  };

  await writeStore(nextStore);
  return order;
}

function formatTimestamp(timestamp: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

function formatCurrency(value: number | null) {
  if (value === null) {
    return "--";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export async function getPaperTradingSummary() {
  const store = await readStore();
  const snapshots = await getQuoteSnapshots(store.paperOrders.map((order) => order.symbol));

  const openOrders = store.paperOrders
    .filter((order) => order.status === "Working")
    .map((order) => ({
      id: order.id,
      symbol: order.symbol,
      side: order.side,
      type: order.type,
      quantity: `${order.quantity} shares`,
      limit: order.limitPrice === null ? "At market" : formatCurrency(order.limitPrice),
      status: order.status,
      submittedAt: formatTimestamp(order.submittedAt),
    }));

  const orderHistory = store.paperOrders
    .filter((order) => order.status !== "Working")
    .map((order) => ({
      id: order.id,
      symbol: order.symbol,
      side: order.side,
      result: order.status as "Filled" | "Rejected" | "Cancelled",
      quantity: `${order.quantity} shares`,
      averagePrice: formatCurrency(order.averagePrice),
      timestamp: formatTimestamp(order.submittedAt),
    }));

  const filledOrders = store.paperOrders.filter((order) => order.status === "Filled");
  const totalTrades = filledOrders.length;
  const winningTrades = filledOrders.filter((order) => {
    const quote = snapshots[order.symbol]?.quote;
    if (!quote?.price || order.averagePrice === null) {
      return false;
    }

    return order.side === "Buy"
      ? quote.price >= order.averagePrice
      : quote.price <= order.averagePrice;
  }).length;

  return {
    openOrders,
    orderHistory,
    metrics: {
      totalTrades,
      winRate: totalTrades === 0 ? 0 : Math.round((winningTrades / totalTrades) * 100),
      filledOrders,
      watchlistCount: store.watchlist.length,
    },
  };
}

export async function getPaperOrderById(id: string) {
  const store = await readStore();
  return store.paperOrders.find((order) => order.id === id) ?? null;
}
