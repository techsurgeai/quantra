import type { ReactNode } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Eye,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import {
  formatCurrency,
  formatSignedPercent,
  getQuoteMap,
} from "@/lib/market-data";
import { getSignals } from "@/lib/signals";

const monthlyReturns = [28, 34, 30, 38, 41, 36, 48, 44, 52, 57, 54, 62];

const openPositions = [
  { symbol: "AAPL", side: "Long", size: "50 sh", entry: 178.42 },
  { symbol: "TSLA", side: "Short", size: "38 sh", entry: 181.12 },
  { symbol: "XAUUSD", side: "Long", size: "12 oz", entry: 2341.5 },
  { symbol: "MSFT", side: "Long", size: "23 sh", entry: 428.16 },
];

function StatCard({
  title,
  value,
  delta,
  icon,
  featured = false,
}: {
  title: string;
  value: string;
  delta: string;
  icon: ReactNode;
  featured?: boolean;
}) {
  return (
    <div
      className={`rounded-[26px] p-5 ${
        featured
          ? "bg-[linear-gradient(135deg,#4F70F7_0%,#364CF2_100%)] text-white shadow-[0_16px_40px_rgba(61,86,240,0.22)]"
          : "border border-[#E1E7F0] bg-white text-[var(--color-ink-800)]"
      }`}
    >
      <div className="mb-7 flex items-center justify-between">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
            featured ? "bg-white/14" : "bg-[#F3F6FB] text-[var(--color-ink-700)]"
          }`}
        >
          {icon}
        </div>
        <span
          className={`rounded-full px-3 py-1 text-[10px] font-bold ${
            featured ? "bg-[#95F0AF] text-[#0E7A34]" : "bg-[#E9FBF1] text-[#14B86D]"
          }`}
        >
          {delta}
        </span>
      </div>
      <p className={`text-sm ${featured ? "text-white/70" : "text-[var(--color-ink-500)]"}`}>{title}</p>
      <p className="mt-2 text-[2rem] font-semibold leading-none">{value}</p>
    </div>
  );
}

function PerformanceChart() {
  const chartHeight = 280;
  const maxValue = Math.max(...monthlyReturns) * 1.25;

  return (
    <div className="mt-6">
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 bottom-10 top-0">
          {[0, 1, 2, 3].map((line) => (
            <div
              key={line}
              className="absolute left-0 right-0 border-t border-dashed border-[#E6ECF4]"
              style={{ top: `${line * 25}%` }}
            />
          ))}
        </div>

        <div className="flex h-[280px] items-end gap-3">
          {monthlyReturns.map((value, index) => {
            const grossHeight = ((value * 1.25) / maxValue) * chartHeight;
            const netHeight = (value / maxValue) * chartHeight;

            return (
              <div key={index} className="flex flex-1 items-end gap-1.5">
                <div
                  className="w-full rounded-t-[18px] bg-[#D5DEEB]"
                  style={{ height: `${grossHeight}px` }}
                />
                <div
                  className="w-full rounded-t-[18px] bg-[linear-gradient(180deg,#5A78F7_0%,#3D56F0_100%)] shadow-[0_10px_24px_rgba(61,86,240,0.18)]"
                  style={{ height: `${netHeight}px` }}
                />
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-5 grid grid-cols-12 text-center text-sm text-[var(--color-ink-500)]">
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => (
          <span key={month}>{month}</span>
        ))}
      </div>
    </div>
  );
}

function parseQuantity(size: string) {
  const parsed = Number(size.split(" ")[0]);
  return Number.isFinite(parsed) ? parsed : 0;
}

export default async function OverviewPage() {
  const aiSignals = await getSignals();
  const quoteMap = await getQuoteMap([
    ...openPositions.map((position) => position.symbol),
    ...aiSignals.map((signal) => signal.symbol),
  ]);

  const enhancedPositions = openPositions.map((position) => {
    const quote = quoteMap[position.symbol];
    const currentPrice = quote?.price ?? position.entry;
    const quantity = parseQuantity(position.size);
    const pnl =
      position.side === "Long"
        ? (currentPrice - position.entry) * quantity
        : (position.entry - currentPrice) * quantity;

    return {
      ...position,
      current: formatCurrency(currentPrice),
      pnl: formatCurrency(pnl),
      change: quote?.percentChange ?? null,
      up: pnl >= 0,
      isLive: Boolean(quote),
    };
  });

  const liveAiSignals = aiSignals.map((signal) => ({
    ...signal,
    quote: quoteMap[signal.symbol] ?? null,
  }));

  const anyLiveQuotes = Object.values(quoteMap).some(Boolean);
  const marketIsOpen = Object.values(quoteMap).some((quote) => quote?.isMarketOpen);

  return (
    <div className="space-y-7">
      <section className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[2.1rem] font-semibold text-[var(--color-ink-800)]">Portfolio Overview</h1>
          <p className="mt-1 text-sm text-[var(--color-ink-500)]">
            Live view of performance, open risk, AI trade ideas, and portfolio health.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className={`rounded-full px-4 py-2 text-sm font-semibold ${marketIsOpen ? "bg-[#E9FBF1] text-[#14B86D]" : "bg-[#FFF4E5] text-[#B45309]"}`}>
            {marketIsOpen ? "Market Open" : "Market Closed"}
          </div>
          <div className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[var(--color-ink-600)] shadow-[0_8px_20px_rgba(15,23,42,0.04)]">
            {anyLiveQuotes ? "Live via Twelve Data" : "Demo data fallback"}
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-4">
        <StatCard title="Net Liquidation" value="$612.9K" delta="+2.08%" icon={<Eye size={18} />} featured />
        <StatCard title="Daily P&L" value="+$24.8K" delta="+1.42%" icon={<TrendingUp size={18} />} />
        <StatCard title="Open Exposure" value="$182.4K" delta="+12.4%" icon={<BriefcaseBusiness size={18} />} />
        <StatCard title="Risk Buffer" value="68%" delta="Healthy" icon={<ShieldAlert size={18} />} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
        <div className="rounded-[28px] border border-[#E1E7F0] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">Performance Flow</h2>
              <p className="mt-1 text-sm text-[var(--color-ink-500)]">
                Monthly portfolio momentum versus realized return pacing.
              </p>
            </div>
            <div className="rounded-full bg-[#F4F7FB] px-3 py-1 text-xs font-medium text-[var(--color-ink-500)]">
              This year
            </div>
          </div>

          <div className="mt-4 flex items-center gap-5 text-sm text-[var(--color-ink-500)]">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D5DEEB]" />
              Gross activity
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#3D56F0]" />
              Net performance
            </div>
          </div>

          <PerformanceChart />
        </div>

        <div className="rounded-[28px] border border-[#E1E7F0] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">Portfolio Statistics</h2>
              <p className="mt-1 text-sm text-[var(--color-ink-500)]">
                Profit distribution and active trade quality.
              </p>
            </div>
            <div className="rounded-full bg-[#F4F7FB] px-3 py-1 text-xs font-medium text-[var(--color-ink-500)]">
              Today
            </div>
          </div>

          <div className="mb-6 flex items-center justify-center">
            <div className="relative h-[220px] w-[220px]">
              <div className="absolute inset-0 rounded-full border-[18px] border-[#E8EDF4]" />
              <div className="absolute inset-[16px] rounded-full border-[16px] border-[#E8EDF4]" />
              <div className="absolute inset-[34px] rounded-full border-[14px] border-[#E8EDF4]" />
              <div className="absolute inset-0 rotate-[35deg] rounded-full border-[18px] border-l-[#405AF2] border-t-[#405AF2] border-transparent" />
              <div className="absolute inset-[16px] rotate-[22deg] rounded-full border-[16px] border-l-[#566FF6] border-t-[#566FF6] border-transparent" />
              <div className="absolute inset-[34px] rotate-[14deg] rounded-full border-[14px] border-l-[#F05252] border-t-[#F05252] border-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-[2rem] font-semibold text-[var(--color-ink-800)]">$9.8K</div>
                <div className="text-sm text-[var(--color-ink-500)]">Net realized P&amp;L</div>
                <div className="mt-2 rounded-full bg-[#E9FBF1] px-3 py-1 text-xs font-semibold text-[#14B86D]">
                  +5.34%
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#405AF2]" />
                <span>Winning Trades</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[var(--color-ink-800)]">$24.8K</span>
                <span className="rounded-full bg-[#E9FBF1] px-2 py-0.5 text-[10px] font-bold text-[#14B86D]">+1.8%</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#566FF6]" />
                <span>Open Position P&amp;L</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[var(--color-ink-800)]">$18.2K</span>
                <span className="rounded-full bg-[#E9FBF1] px-2 py-0.5 text-[10px] font-bold text-[#14B86D]">+2.3%</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F05252]" />
                <span>Losing Trades</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[var(--color-ink-800)]">$1.4K</span>
                <span className="rounded-full bg-[#FFF0F1] px-2 py-0.5 text-[10px] font-bold text-[#F05252]">-1.04%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.95fr]">
        <div className="rounded-[28px] border border-[#E1E7F0] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">Open Positions</h2>
              <p className="mt-1 text-sm text-[var(--color-ink-500)]">
                Active exposure, live pricing, and trade-by-trade profitability.
              </p>
            </div>
            <div className="rounded-full bg-[#F4F7FB] px-3 py-1 text-xs font-medium text-[var(--color-ink-500)]">
              {enhancedPositions.length} Active
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr className="border-b border-[#EEF2F7] text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">
                  <th className="px-4 py-4 font-semibold">Symbol</th>
                  <th className="px-4 py-4 font-semibold">Side</th>
                  <th className="px-4 py-4 font-semibold">Size</th>
                  <th className="px-4 py-4 font-semibold">Entry</th>
                  <th className="px-4 py-4 font-semibold">Current</th>
                  <th className="px-4 py-4 font-semibold text-right">P&amp;L</th>
                </tr>
              </thead>
              <tbody>
                {enhancedPositions.map((position) => (
                  <tr key={position.symbol} className="border-b border-[#F2F5FA] text-sm last:border-b-0">
                    <td className="px-4 py-4 font-semibold text-[var(--color-ink-800)]">
                      {position.symbol}
                      {!position.isLive ? (
                        <span className="ml-2 rounded-full bg-[#F4F7FB] px-2 py-1 text-[10px] font-medium text-[var(--color-ink-500)]">
                          demo
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          position.side === "Long"
                            ? "bg-[#EEF4FF] text-primary"
                            : "bg-[#FFF3E8] text-[#D97706]"
                        }`}
                      >
                        {position.side}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[var(--color-ink-600)]">{position.size}</td>
                    <td className="px-4 py-4 text-[var(--color-ink-600)]">{formatCurrency(position.entry)}</td>
                    <td className="px-4 py-4 text-[var(--color-ink-600)]">{position.current}</td>
                    <td className="px-4 py-4">
                      <div className={`flex items-center justify-end gap-2 font-semibold ${position.up ? "text-[#14B86D]" : "text-[#F05252]"}`}>
                        {position.up ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                        <div className="text-right">
                          <div>{position.pnl}</div>
                          <div className="text-xs">{formatSignedPercent(position.change)}</div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-[#E1E7F0] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">AI Radar</h2>
                <p className="mt-1 text-sm text-[var(--color-ink-500)]">
                  Signals currently competing for approval.
                </p>
              </div>
              <div className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-semibold text-primary">
                {anyLiveQuotes ? "Live market context" : "Model v2.4"}
              </div>
            </div>

            <div className="space-y-4">
              {liveAiSignals.map((signal) => (
                <div key={signal.symbol} className="rounded-[22px] border border-[#E8EDF4] bg-[#F8FAFD] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="text-lg font-semibold text-[var(--color-ink-800)]">{signal.symbol}</div>
                        {signal.quote ? (
                          <span className="rounded-full bg-[#EAFBF2] px-2 py-1 text-[10px] font-semibold text-[#16935C]">
                            live
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">
                        {signal.direction === "Long" ? "Long Bias" : "Short Bias"}
                      </div>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-primary">
                      <Bot size={18} />
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-[var(--color-ink-600)]">{signal.summary}</p>
                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[var(--color-ink-500)]">
                    <span>Confidence</span>
                    <span className="text-[var(--color-ink-800)]">{signal.confidence}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-[#DDE5F0]">
                    <div
                      className="h-2 rounded-full bg-[linear-gradient(90deg,#15B979_0%,#3D56F0_100%)]"
                      style={{ width: `${signal.confidence}%` }}
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-[var(--color-ink-500)]">Last price</span>
                    <div className="text-right">
                      <div className="font-semibold text-[var(--color-ink-800)]">
                        {signal.quote ? formatCurrency(signal.quote.price) : "--"}
                      </div>
                      <div className={`${(signal.quote?.percentChange ?? 0) >= 0 ? "text-[#14B86D]" : "text-[#F05252]"}`}>
                        {signal.quote ? formatSignedPercent(signal.quote.percentChange) : "demo"}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs font-semibold">
                    <span className="text-[var(--color-ink-500)]">Signal source</span>
                    <span className={signal.source === "openai" ? "text-primary" : "text-[var(--color-ink-500)]"}>
                      {signal.source === "openai" ? "OpenAI market read" : "Quant market model"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-[#E1E7F0] bg-[linear-gradient(135deg,#f8fbff_0%,#eef4ff_100%)] p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary">
                <Activity size={18} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[var(--color-ink-800)]">Session Snapshot</h3>
                <p className="text-sm text-[var(--color-ink-500)]">What matters right now</p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-[var(--color-ink-600)]">
              <div className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-4">
                <span>Active strategies</span>
                <span className="font-semibold text-[var(--color-ink-800)]">3 running</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-4">
                <span>Pending approvals</span>
                <span className="font-semibold text-[var(--color-ink-800)]">5 queued</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-4">
                <span>Data source</span>
                <span className="font-semibold text-[var(--color-ink-800)]">
                  {anyLiveQuotes ? "Twelve Data live" : "Fallback demo mode"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
