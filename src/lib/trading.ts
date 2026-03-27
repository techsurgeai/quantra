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

export type OpenOrder = {
  id: string;
  symbol: string;
  side: "Buy" | "Sell";
  type: string;
  quantity: string;
  limit: string;
  status: string;
  submittedAt: string;
};

export type OrderHistoryItem = {
  id: string;
  symbol: string;
  side: "Buy" | "Sell";
  result: "Filled" | "Rejected" | "Cancelled";
  quantity: string;
  averagePrice: string;
  timestamp: string;
};

export const instruments: Instrument[] = [
  {
    symbol: "NVDA",
    name: "NVIDIA Corp.",
    price: "$538.45",
    change: "+2.8%",
    thesis: "Momentum remains strong after buy-side volume expansion and persistent semiconductor leadership.",
    side: "Buy",
    confidence: 87,
    quantity: "25 shares",
  },
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: "$182.15",
    change: "+1.2%",
    thesis: "Trend is constructive, but entry quality improves with a disciplined pullback near support.",
    side: "Buy",
    confidence: 74,
    quantity: "40 shares",
  },
  {
    symbol: "TSLA",
    name: "Tesla Inc.",
    price: "$176.25",
    change: "-1.9%",
    thesis: "Volatility is elevated and position sizing should stay controlled until price structure stabilizes.",
    side: "Sell",
    confidence: 69,
    quantity: "18 shares",
  },
];

export const openOrders: OpenOrder[] = [
  {
    id: "ORD-1024",
    symbol: "NVDA",
    side: "Buy",
    type: "Limit",
    quantity: "25 shares",
    limit: "$534.00",
    status: "Working",
    submittedAt: "Today, 09:42 AM",
  },
  {
    id: "ORD-1021",
    symbol: "AAPL",
    side: "Buy",
    type: "Stop Limit",
    quantity: "40 shares",
    limit: "$181.20",
    status: "Pending Trigger",
    submittedAt: "Today, 09:18 AM",
  },
  {
    id: "ORD-1017",
    symbol: "TSLA",
    side: "Sell",
    type: "Market",
    quantity: "18 shares",
    limit: "At market",
    status: "Queued",
    submittedAt: "Today, 08:56 AM",
  },
];

export const orderHistory: OrderHistoryItem[] = [
  {
    id: "HIS-992",
    symbol: "MSFT",
    side: "Buy",
    result: "Filled",
    quantity: "22 shares",
    averagePrice: "$421.82",
    timestamp: "Today, 08:21 AM",
  },
  {
    id: "HIS-988",
    symbol: "GOOGL",
    side: "Sell",
    result: "Rejected",
    quantity: "10 shares",
    averagePrice: "--",
    timestamp: "Yesterday, 03:14 PM",
  },
  {
    id: "HIS-981",
    symbol: "AMD",
    side: "Buy",
    result: "Cancelled",
    quantity: "35 shares",
    averagePrice: "--",
    timestamp: "Yesterday, 11:02 AM",
  },
  {
    id: "HIS-975",
    symbol: "AAPL",
    side: "Buy",
    result: "Filled",
    quantity: "30 shares",
    averagePrice: "$179.44",
    timestamp: "Mar 25, 02:48 PM",
  },
];

export function findInstrument(symbol: string) {
  return instruments.find((instrument) => instrument.symbol === symbol.toUpperCase());
}
