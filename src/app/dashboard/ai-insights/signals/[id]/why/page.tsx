import Link from "next/link";
import { ArrowRight, Bot } from "lucide-react";
import { notFound } from "next/navigation";
import SignalFlowShell from "@/components/signals/SignalFlowShell";
import { getSignal } from "@/lib/signals";

export default async function WhySignalPage({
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
      eyebrow="Why This Signal"
      title={`Why Quantra likes ${signal.symbol}`}
      description="This screen explains the reasoning behind the recommendation instead of asking the user to trust the model blindly."
      backHref={`/dashboard/ai-insights/signals/${signal.id}`}
      backLabel="Back to Signal Detail"
    >
      <section className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
            <Bot size={18} />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">Model reasoning</h2>
            <p className="text-sm text-[var(--color-ink-500)]">The user should understand the source of conviction.</p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {signal.why.map((item) => (
            <div key={item} className="rounded-[22px] border border-[#E8EDF4] bg-[#FBFCFE] px-5 py-4 text-sm leading-7 text-[var(--color-ink-600)]">
              {item}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/dashboard/ai-insights/signals/${signal.id}/decision`}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
          >
            Continue to Decision
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </SignalFlowShell>
  );
}
