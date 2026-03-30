import Link from "next/link";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { notFound } from "next/navigation";
import SignalFlowShell from "@/components/signals/SignalFlowShell";
import { getSignal } from "@/lib/signals";

export default async function SignalDecisionPage({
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
      eyebrow="Approve / Reject"
      title={`Decide whether to act on ${signal.symbol}`}
      description="This screen gives the user a clear point to approve the AI suggestion or reject it before any execution step."
      backHref={`/dashboard/ai-insights/signals/${signal.id}/why`}
      backLabel="Back to Why This Signal"
    >
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] border border-[#D9EEDD] bg-[linear-gradient(135deg,#EFFBF3_0%,#FFFFFF_100%)] p-6 shadow-[0_14px_35px_rgba(21,185,121,0.10)]">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAFBF2] text-[#16935C]">
            <CheckCircle2 size={20} />
          </div>
          <h2 className="mt-5 text-2xl font-semibold text-[var(--color-ink-800)]">Approve signal</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--color-ink-600)]">
            Move into a risk impact preview before execution confirmation. This is the path for users who want to follow the recommendation.
          </p>
          <Link
            href={`/dashboard/ai-insights/signals/${signal.id}/risk-preview`}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
          >
            Preview Risk Impact
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="rounded-[28px] border border-[#F1D6DA] bg-[linear-gradient(135deg,#FFF7F8_0%,#FFFFFF_100%)] p-6 shadow-[0_14px_35px_rgba(225,29,72,0.10)]">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1F2] text-[#E11D48]">
            <XCircle size={20} />
          </div>
          <h2 className="mt-5 text-2xl font-semibold text-[var(--color-ink-800)]">Reject signal</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--color-ink-600)]">
            End the flow with a clear rejected state so the user knows the recommendation was intentionally dismissed.
          </p>
          <Link
            href={`/dashboard/ai-insights/signals/${signal.id}/rejected`}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-[#F0D7DB] bg-white px-5 py-4 text-sm font-semibold text-[#B4234D] transition hover:bg-[#FFF7F8]"
          >
            Reject Signal
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SignalFlowShell>
  );
}
