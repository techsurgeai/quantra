import Link from "next/link";
import { ArrowRight, BarChart3, ShieldCheck, TrendingUp } from "lucide-react";
import { notFound } from "next/navigation";
import TradingFlowShell from "@/components/trading/TradingFlowShell";
import { findInstrument } from "@/lib/trading";
import { submitPaperTradeAction } from "@/app/dashboard/trading/actions";

function parseQuantity(quantity: string) {
  const parsed = Number(quantity.split(" ")[0]);
  return Number.isFinite(parsed) ? parsed : 10;
}

export default async function TradeDetailPage({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol } = await params;
  const instrument = await findInstrument(symbol);

  if (!instrument) {
    notFound();
  }

  return (
    <TradingFlowShell
      eyebrow="Trade Detail"
      title={`${instrument.symbol} trade context`}
      description="Trade detail is where a user understands the idea before opening the order ticket."
    >
      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl font-semibold text-[var(--color-ink-800)]">{instrument.symbol}</h2>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${instrument.side === "Buy" ? "bg-[#EAFBF2] text-[#16935C]" : "bg-[#FFF1F2] text-[#E11D48]"}`}>
                  {instrument.side}
                </span>
              </div>
              <p className="mt-2 text-sm text-[var(--color-ink-500)]">{instrument.name}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-semibold text-[var(--color-ink-800)]">{instrument.price}</div>
              <div className="mt-1 text-sm text-[#16935C]">{instrument.change}</div>
            </div>
          </div>

          <div className="mt-6 rounded-[24px] border border-[#E8EDF4] bg-[#FBFCFE] p-5">
            <div className="text-sm font-semibold text-[var(--color-ink-800)]">Trade thesis</div>
            <p className="mt-3 text-sm leading-7 text-[var(--color-ink-600)]">{instrument.thesis}</p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-[22px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Confidence</div><div className="mt-2 text-2xl font-semibold text-[var(--color-ink-800)]">{instrument.confidence}%</div></div>
            <div className="rounded-[22px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Suggested Size</div><div className="mt-2 text-2xl font-semibold text-[var(--color-ink-800)]">{instrument.quantity}</div></div>
            <div className="rounded-[22px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Bias</div><div className="mt-2 text-2xl font-semibold text-[var(--color-ink-800)]">{instrument.side}</div></div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <form action={submitPaperTradeAction}>
              <input type="hidden" name="symbol" value={instrument.symbol} />
              <input type="hidden" name="side" value={instrument.side} />
              <input type="hidden" name="quantity" value={parseQuantity(instrument.quantity)} />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
              >
                Send To Paper Book
                <ArrowRight size={16} />
              </button>
            </form>
            <Link
              href="/dashboard/trading/review"
              className="inline-flex items-center justify-center rounded-2xl border border-[#D9E3EF] bg-white px-5 py-4 text-sm font-medium text-[var(--color-ink-700)] transition hover:bg-[#F8FAFD]"
            >
              Jump to Review
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
                <TrendingUp size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">Signal context</h2>
                <p className="text-sm text-[var(--color-ink-500)]">Why the idea exists.</p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm leading-7 text-[var(--color-ink-600)]">
              <p>Momentum remains aligned with sector leadership and relative strength.</p>
              <p>Volume participation supports continuation rather than a fragile one-candle move.</p>
              <p>Entry quality improves when the risk budget remains inside the configured capital limit.</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ECFBF4] text-[#16935C]">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">Execution readiness</h2>
                <p className="text-sm text-[var(--color-ink-500)]">What should be checked before placing.</p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-[22px] bg-[#FBFCFE] p-4">
              <BarChart3 size={18} className="text-primary" />
              <p className="text-sm leading-6 text-[var(--color-ink-600)]">Trade detail should help the user move into the ticket with enough context, not force them to guess from a symbol and price alone.</p>
            </div>
          </div>
        </div>
      </section>
    </TradingFlowShell>
  );
}
