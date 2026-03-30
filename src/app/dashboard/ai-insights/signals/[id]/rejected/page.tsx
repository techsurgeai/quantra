import Link from "next/link";
import { XCircle } from "lucide-react";
import { notFound } from "next/navigation";
import SignalFlowShell from "@/components/signals/SignalFlowShell";
import { getSignal } from "@/lib/signals";

export default async function SignalRejectedPage({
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
      eyebrow="Signal Rejected"
      title={`${signal.symbol} signal dismissed`}
      description="A rejected state gives the user closure and confirms that the AI recommendation was intentionally not acted on."
      backHref={`/dashboard/ai-insights/signals/${signal.id}/decision`}
      backLabel="Back to Decision"
    >
      <section className="rounded-[30px] border border-[#F1D6DA] bg-[linear-gradient(135deg,#FFF7F8_0%,#FFFFFF_100%)] p-7 shadow-[0_20px_50px_rgba(225,29,72,0.10)]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF1F2] text-[#E11D48]">
          <XCircle size={24} />
        </div>
        <h2 className="mt-5 text-3xl font-semibold text-[var(--color-ink-800)]">Signal rejected.</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-ink-600)]">
          The user chose not to act on the {signal.symbol} recommendation. This keeps the decision explicit and avoids the ambiguity of silently ignoring an AI suggestion.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard/ai-insights"
            className="inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
          >
            Return to AI Insights
          </Link>
          <Link
            href={`/dashboard/ai-insights/signals/${signal.id}`}
            className="inline-flex items-center justify-center rounded-2xl border border-[#F0D7DB] bg-white px-5 py-4 text-sm font-medium text-[#B4234D] transition hover:bg-[#FFF7F8]"
          >
            Reopen Signal
          </Link>
        </div>
      </section>
    </SignalFlowShell>
  );
}
