import { ArrowDownRight, ArrowUpRight, Globe2, Radio, TrendingUp } from "lucide-react";
import {
  formatCurrency,
  formatSignedPercent,
  getQuoteMap,
} from "@/lib/market-data";
import { getQuoteSnapshotList } from "@/server/market/service";
import { getWatchlist } from "@/server/paper-trading/store";

const defaultWatchlist = [
  { symbol: "AAPL", name: "Apple", sector: "Technology" },
  { symbol: "MSFT", name: "Microsoft", sector: "Technology" },
  { symbol: "NVDA", name: "NVIDIA", sector: "Semiconductors" },
  { symbol: "GOOGL", name: "Alphabet", sector: "Communication Services" },
  { symbol: "AMZN", name: "Amazon", sector: "Consumer Discretionary" },
  { symbol: "TSLA", name: "Tesla", sector: "Automotive" },
  { symbol: "META", name: "Meta", sector: "Communication Services" },
  { symbol: "SPY", name: "S&P 500 ETF", sector: "Index" },
  { symbol: "QQQ", name: "Nasdaq 100 ETF", sector: "Index" },
];

function StatCard({
  title,
  value,
  detail,
}: {
  title: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-[24px] border border-[#E1E7F0] bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-500)]">
        {title}
      </div>
      <div className="mt-3 text-[1.9rem] font-semibold text-[var(--color-ink-800)]">{value}</div>
      <div className="mt-2 text-sm text-[var(--color-ink-500)]">{detail}</div>
    </div>
  );
}

export default async function MarketsPage() {
  const savedWatchlist = await getWatchlist();
  const watchlist =
    defaultWatchlist.filter((item) => savedWatchlist.includes(item.symbol)).length > 0
      ? defaultWatchlist.filter((item) => savedWatchlist.includes(item.symbol))
      : defaultWatchlist;
  const quotes = await getQuoteMap(watchlist.map((item) => item.symbol));
  const snapshots = await getQuoteSnapshotList(watchlist.map((item) => item.symbol));

  const rows = watchlist.map((item) => {
    const quote = quotes[item.symbol];
    const change = quote?.change ?? null;
    const percentChange = quote?.percentChange ?? null;
    const positive = (change ?? 0) >= 0;

    return {
      ...item,
      quote,
      positive,
      price: formatCurrency(quote?.price ?? null),
      changeValue:
        change === null
          ? "--"
          : `${positive ? "+" : ""}${formatCurrency(change)}`,
      percentValue: formatSignedPercent(percentChange),
    };
  });

  const liveRows = rows.filter((row) => row.quote);
  const advancing = liveRows.filter((row) => (row.quote?.percentChange ?? 0) >= 0).length;
  const declining = liveRows.length - advancing;
  const averageMove =
    liveRows.length > 0
      ? liveRows.reduce((sum, row) => sum + (row.quote?.percentChange ?? 0), 0) / liveRows.length
      : null;
  const anyLive = liveRows.length > 0;
  const marketOpen = liveRows.some((row) => row.quote?.isMarketOpen);
  const degradedCount = snapshots.filter((snapshot) => snapshot.health !== "healthy").length;
  const primaryIssue = snapshots.find((snapshot) => snapshot.issue)?.issue;

  return (
    <div className="space-y-7">
      <section className="rounded-[30px] border border-[#CFE0FF] bg-[linear-gradient(135deg,#0F1E52_0%,#2647D9_58%,#76B8FF_100%)] p-6 text-white shadow-[0_24px_60px_rgba(40,67,212,0.24)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex rounded-full bg-white/14 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white/90">
              New Market Data Service Active
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em]">
              This page is running on the updated backend quote service.
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/78">
              Quotes now come through the app&apos;s new normalized market-data layer with provider, freshness, and health tracking.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[22px] border border-white/14 bg-white/10 px-4 py-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/68">Provider</div>
              <div className="mt-2 text-lg font-semibold">{anyLive ? "Twelve Data" : "Fallback"}</div>
            </div>
            <div className="rounded-[22px] border border-white/14 bg-white/10 px-4 py-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/68">Health</div>
              <div className="mt-2 text-lg font-semibold">{degradedCount === 0 ? "Healthy" : "Degraded"}</div>
            </div>
            <div className="rounded-[22px] border border-white/14 bg-white/10 px-4 py-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/68">Saved Watchlist</div>
              <div className="mt-2 text-sm font-semibold leading-6">{watchlist.length} symbols</div>
            </div>
          </div>
        </div>
        {primaryIssue ? <div className="mt-4 text-sm text-white/74">Current feed note: {primaryIssue}</div> : null}
      </section>

      <section className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[2.1rem] font-semibold text-[var(--color-ink-800)]">Live Markets</h1>
          <p className="mt-1 text-sm text-[var(--color-ink-500)]">
            Real-time watchlist for major stocks and market benchmarks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              marketOpen ? "bg-[#E9FBF1] text-[#14B86D]" : "bg-[#FFF4E5] text-[#B45309]"
            }`}
          >
            {marketOpen ? "Market Open" : "Market Closed"}
          </div>
          <div className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[var(--color-ink-600)] shadow-[0_8px_20px_rgba(15,23,42,0.04)]">
            {anyLive ? "Live via Twelve Data" : "Demo fallback active"}
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        <StatCard
          title="Tracking"
          value={`${rows.length} symbols`}
          detail="Large-cap leaders and index ETFs in one screen."
        />
        <StatCard
          title="Breadth"
          value={anyLive ? `${advancing} up / ${declining} down` : "Waiting for live feed"}
          detail="Advancers versus decliners across the watchlist."
        />
        <StatCard
          title="Average Move"
          value={anyLive ? formatSignedPercent(averageMove) : "--"}
          detail="Average percent change across the current live symbols."
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.45fr_0.9fr]">
        <div className="rounded-[28px] border border-[#E1E7F0] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">Market Watchlist</h2>
              <p className="mt-1 text-sm text-[var(--color-ink-500)]">
                Live market prices, daily change, and quick sector context.
              </p>
            </div>
            <div className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-semibold text-primary">
              {anyLive ? "Auto-refreshing" : "Static fallback"}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr className="border-b border-[#EEF2F7] text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">
                  <th className="px-4 py-4 font-semibold">Symbol</th>
                  <th className="px-4 py-4 font-semibold">Company</th>
                  <th className="px-4 py-4 font-semibold">Sector</th>
                  <th className="px-4 py-4 font-semibold">Last Price</th>
                  <th className="px-4 py-4 font-semibold">Change</th>
                  <th className="px-4 py-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.symbol} className="border-b border-[#F2F5FA] text-sm last:border-b-0">
                    <td className="px-4 py-4 font-semibold text-[var(--color-ink-800)]">{row.symbol}</td>
                    <td className="px-4 py-4 text-[var(--color-ink-600)]">{row.name}</td>
                    <td className="px-4 py-4 text-[var(--color-ink-500)]">{row.sector}</td>
                    <td className="px-4 py-4 font-medium text-[var(--color-ink-800)]">{row.price}</td>
                    <td className="px-4 py-4">
                      <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-semibold ${row.positive ? "bg-[#E9FBF1] text-[#14B86D]" : "bg-[#FFF0F1] text-[#F05252]"}`}>
                        {row.positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
                        <span>{row.changeValue}</span>
                        <span>{row.percentValue}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      {row.quote ? (
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF4FF] px-3 py-1.5 text-xs font-semibold text-primary">
                          <Radio size={13} />
                          Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F7FB] px-3 py-1.5 text-xs font-semibold text-[var(--color-ink-500)]">
                          Demo
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-[#E1E7F0] bg-[linear-gradient(135deg,#f8fbff_0%,#eef4ff_100%)] p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary">
                <TrendingUp size={18} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[var(--color-ink-800)]">What You’re Seeing</h3>
                <p className="text-sm text-[var(--color-ink-500)]">How the price panel behaves</p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-[var(--color-ink-600)]">
              <div className="rounded-2xl bg-white/85 px-4 py-4">
                Prices refresh from the same live market service already used elsewhere in the dashboard.
              </div>
              <div className="rounded-2xl bg-white/85 px-4 py-4">
                If the API key is missing or a quote fails, the row stays visible and falls back cleanly.
              </div>
              <div className="rounded-2xl bg-white/85 px-4 py-4">
                Green rows indicate positive daily movement, while red rows indicate a pullback.
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#E1E7F0] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4F7FB] text-[var(--color-ink-700)]">
                <Globe2 size={18} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[var(--color-ink-800)]">Feed Status</h3>
                <p className="text-sm text-[var(--color-ink-500)]">Current data availability</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl bg-[#F8FAFD] px-4 py-4 text-sm">
                <span className="text-[var(--color-ink-500)]">Source</span>
                <span className="font-semibold text-[var(--color-ink-800)]">
                  {anyLive ? "Twelve Data" : "Fallback mode"}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#F8FAFD] px-4 py-4 text-sm">
                <span className="text-[var(--color-ink-500)]">Live rows</span>
                <span className="font-semibold text-[var(--color-ink-800)]">{liveRows.length}</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#F8FAFD] px-4 py-4 text-sm">
                <span className="text-[var(--color-ink-500)]">Refresh window</span>
                <span className="font-semibold text-[var(--color-ink-800)]">~60 seconds</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
