import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { notFound } from "next/navigation";
import SignalFlowShell from "@/components/signals/SignalFlowShell";
import { getSignal } from "@/lib/signals";

export default async function SignalConfirmedPage({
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
      eyebrow="Execution Confirmation"
      title={`${signal.symbol} signal approved`}
      description="This screen closes the AI signal workflow and hands the user into the trading execution side of the product."
      backHref={`/dashboard/ai-insights/signals/${signal.id}/risk-preview`}
      backLabel="Back to Risk Preview"
    >
      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[30px] border border-[#D9EEDD] bg-[linear-gradient(135deg,#EFFBF3_0%,#FFFFFF_100%)] p-7 shadow-[0_20px_50px_rgba(21,185,121,0.10)]">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAFBF2] text-[#16935C]">
            <CheckCircle2 size={24} />
          </div>
          <h2 className="mt-5 text-3xl font-semibold text-[var(--color-ink-800)]">Signal approved for execution.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-ink-600)]">
            {signal.symbol} has been accepted by the user and is ready to flow into the trade execution experience with the recommended entry, stop-loss, and take-profit context attached.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-[22px] bg-white p-4 shadow-[0_8px_20px_rgba(15,23,42,0.04)]"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Direction</div><div className="mt-2 text-lg font-semibold text-[var(--color-ink-800)]">{signal.direction}</div></div>
            <div className="rounded-[22px] bg-white p-4 shadow-[0_8px_20px_rgba(15,23,42,0.04)]"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Entry</div><div className="mt-2 text-lg font-semibold text-[var(--color-ink-800)]">{signal.entryPrice}</div></div>
            <div className="rounded-[22px] bg-white p-4 shadow-[0_8px_20px_rgba(15,23,42,0.04)]"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Confidence</div><div className="mt-2 text-lg font-semibold text-[var(--color-ink-800)]">{signal.confidence}%</div></div>
          </div>
        </div>

        <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">Next step</h2>
          <p className="mt-2 text-sm leading-7 text-[var(--color-ink-600)]">
            From here the user should naturally move into the trade workflow if they want to place the corresponding order.
          </p>
          <Link
            href={`/dashboard/trading/trades/${signal.symbol}`}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
          >
            Open Trade Detail
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SignalFlowShell>
  );
}
