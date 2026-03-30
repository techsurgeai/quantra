import Link from "next/link";
import { ArrowRight, BarChart3, ShieldCheck, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";
import SignalFlowShell from "@/components/signals/SignalFlowShell";
import { getSignal } from "@/lib/signals";

export default async function SignalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const signal = await getSignal(id);

  if (!signal) {
    notFound();
  }

  return (
    <SignalFlowShell
      eyebrow="Signal Detail"
      title={`${signal.symbol} recommendation overview`}
      description="Signal detail is the first stop for understanding what the AI is suggesting before the user accepts or rejects it."
    >
      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl font-semibold text-[var(--color-ink-800)]">{signal.symbol}</h2>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${signal.direction === "Long" ? "bg-[#EAFBF2] text-[#16935C]" : "bg-[#FFF1F2] text-[#E11D48]"}`}>
                  {signal.direction}
                </span>
                <span className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-semibold text-primary">
                  {signal.confidence}% confidence
                </span>
              </div>
              <p className="mt-2 text-sm text-[var(--color-ink-500)]">{signal.name}</p>
            </div>
            <div className="rounded-[22px] bg-[#FBFCFE] px-4 py-3 text-right">
              <div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Entry Price</div>
              <div className="mt-2 text-2xl font-semibold text-[var(--color-ink-800)]">{signal.entryPrice}</div>
            </div>
          </div>

          <div className="mt-6 rounded-[24px] border border-[#E8EDF4] bg-[#FBFCFE] p-5">
            <div className="text-sm font-semibold text-[var(--color-ink-800)]">Signal summary</div>
            <p className="mt-3 text-sm leading-7 text-[var(--color-ink-600)]">{signal.summary}</p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-[22px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Stop Loss</div><div className="mt-2 text-2xl font-semibold text-[#E11D48]">{signal.stopLoss}</div></div>
            <div className="rounded-[22px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Take Profit</div><div className="mt-2 text-2xl font-semibold text-[#16935C]">{signal.takeProfit}</div></div>
            <div className="rounded-[22px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Risk / Reward</div><div className="mt-2 text-2xl font-semibold text-[var(--color-ink-800)]">{signal.riskReward}</div></div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/dashboard/ai-insights/signals/${signal.id}/why`}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Why This Signal
              <ArrowRight size={16} />
            </Link>
            <Link
              href={`/dashboard/ai-insights/signals/${signal.id}/decision`}
              className="inline-flex items-center justify-center rounded-2xl border border-[#D9E3EF] bg-white px-5 py-4 text-sm font-medium text-[var(--color-ink-700)] transition hover:bg-[#F8FAFD]"
            >
              Go to Decision
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
                <Sparkles size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">What this screen does</h2>
                <p className="text-sm text-[var(--color-ink-500)]">The first decision point for the user.</p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm leading-7 text-[var(--color-ink-600)]">
              <p>It gives the recommendation enough context that the user does not have to trust a bare ticker and confidence score.</p>
              <p>It sets up the explanation and risk steps that follow before execution is confirmed.</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ECFBF4] text-[#16935C]">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">Signal snapshot</h2>
                <p className="text-sm text-[var(--color-ink-500)]">The core trade profile at a glance.</p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-[22px] bg-[#FBFCFE] p-4">
              <BarChart3 size={18} className="text-primary" />
              <p className="text-sm leading-6 text-[var(--color-ink-600)]">This signal is structured to feed directly into approval and later into the trading execution workflow.</p>
            </div>
          </div>
        </div>
      </section>
    </SignalFlowShell>
  );
}
