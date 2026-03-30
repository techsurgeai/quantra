import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";
import SignalFlowShell from "@/components/signals/SignalFlowShell";
import { getSignal } from "@/lib/signals";

export default async function SignalRiskPreviewPage({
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
      eyebrow="Risk Impact Preview"
      title={`How ${signal.symbol} affects the portfolio`}
      description="Before confirming execution, the user should see what approving the signal means for concentration, drawdown controls, and available capital."
      backHref={`/dashboard/ai-insights/signals/${signal.id}/decision`}
      backLabel="Back to Decision"
    >
      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">Portfolio impact</h2>
          <div className="mt-5 space-y-4">
            {signal.riskImpact.map((item) => (
              <div key={item} className="rounded-[22px] border border-[#E8EDF4] bg-[#FBFCFE] px-5 py-4 text-sm leading-7 text-[var(--color-ink-600)]">
                {item}
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/dashboard/ai-insights/signals/${signal.id}/confirmed`}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Confirm Execution
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ECFBF4] text-[#16935C]">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">Why preview risk</h2>
              <p className="text-sm text-[var(--color-ink-500)]">This is the safeguard before action.</p>
            </div>
          </div>
          <div className="mt-5 space-y-3 text-sm leading-7 text-[var(--color-ink-600)]">
            <p>Signal confidence alone is not enough. Users need to know how the recommendation changes portfolio shape.</p>
            <p>This is the bridge between AI recommendation and a real execution workflow.</p>
          </div>
        </div>
      </section>
    </SignalFlowShell>
  );
}
