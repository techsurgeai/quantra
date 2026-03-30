import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ShieldCheck,
  Target,
  XCircle,
} from "lucide-react";
import { getSignals } from "@/lib/signals";

export default async function AIInsightsPage() {
  const signals = await getSignals();

  return (
    <div className="space-y-7">
      <section className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="rounded-[30px] border border-[#DFE7F2] bg-[linear-gradient(135deg,#101B3D_0%,#2843D4_56%,#71B8FF_100%)] p-7 text-white shadow-[0_24px_60px_rgba(40,67,212,0.22)]">
          <div className="inline-flex rounded-full bg-white/12 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white/88">
            AI Signal Workflow
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em]">
            Signals now have a real path
            <span className="block text-white/78">from insight to execution.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76">
            Market-driven recommendations now flow from live or fallback quotes into dedicated screens for detail,
            explanation, approval or rejection, risk impact, and execution confirmation.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <div className="rounded-[22px] border border-white/14 bg-white/10 p-4">
              <div className="text-sm font-semibold">Signal Detail</div>
              <div className="mt-2 text-sm leading-6 text-white/74">Inspect the trade setup before acting on it.</div>
            </div>
            <div className="rounded-[22px] border border-white/14 bg-white/10 p-4">
              <div className="text-sm font-semibold">Risk Preview</div>
              <div className="mt-2 text-sm leading-6 text-white/74">Understand how the recommendation affects portfolio exposure.</div>
            </div>
            <div className="rounded-[22px] border border-white/14 bg-white/10 p-4">
              <div className="text-sm font-semibold">Execution Confirmation</div>
              <div className="mt-2 text-sm leading-6 text-white/74">End with a clear accepted or rejected outcome state.</div>
            </div>
          </div>
        </div>

        <div className="rounded-[30px] border border-[#E2E8F2] bg-white p-7 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-ink-500)]">How It Fits</p>
              <h2 className="mt-2 text-2xl font-semibold text-[var(--color-ink-800)]">Where this flow belongs</h2>
            </div>
            <div className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-semibold text-primary">
              {signals.some((signal) => signal.source === "openai") ? "OpenAI Active" : "Market Model"}
            </div>
          </div>

          <div className="mt-5 space-y-3 text-sm leading-7 text-[var(--color-ink-600)]">
            <p>This workflow belongs under `AI Insights`, because it starts from generated recommendations rather than from manual trade entry.</p>
            <p>The natural path is: signal detail, why this signal, approve or reject, risk impact preview, then execution confirmation.</p>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <Link
              href={`/dashboard/ai-insights/signals/${signals[0].id}`}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Start Signal Flow
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">Signals awaiting action</h2>
              <p className="mt-1 text-sm text-[var(--color-ink-500)]">Each recommendation now opens into its own decision flow.</p>
            </div>
            <div className="rounded-full bg-[#F4F7FB] px-3 py-1 text-xs font-medium text-[var(--color-ink-500)]">
              {signals.length} signals
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {signals.map((signal) => (
              <div key={signal.id} className="flex items-center justify-between rounded-[22px] border border-[#E8EDF4] bg-[#FBFCFE] px-5 py-4">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="text-lg font-semibold text-[var(--color-ink-800)]">{signal.symbol}</div>
                    <div className={`rounded-full px-3 py-1 text-xs font-semibold ${signal.direction === "Long" ? "bg-[#EAFBF2] text-[#16935C]" : "bg-[#FFF1F2] text-[#E11D48]"}`}>
                      {signal.direction}
                    </div>
                    <div className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-semibold text-primary">
                      {signal.confidence}% confidence
                    </div>
                    <div className="rounded-full bg-[#F4F7FB] px-3 py-1 text-xs font-semibold text-[var(--color-ink-500)]">
                      {signal.source === "openai" ? "OpenAI" : "Market model"}
                    </div>
                  </div>
                  <p className="mt-1 text-sm text-[var(--color-ink-500)]">{signal.name}</p>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-ink-600)]">{signal.summary}</p>
                </div>

                <Link
                  href={`/dashboard/ai-insights/signals/${signal.id}`}
                  className="ml-4 inline-flex shrink-0 items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
                >
                  Open Signal
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">Flow States</h2>
                <p className="mt-1 text-sm text-[var(--color-ink-500)]">The screens that complete the AI recommendation journey.</p>
              </div>
              <div className="rounded-full bg-[#F4F7FB] px-3 py-1 text-xs font-medium text-[var(--color-ink-500)]">
                4 states
              </div>
            </div>

            <div className="space-y-3">
              <Link href={`/dashboard/ai-insights/signals/${signals[0].id}/why`} className="flex items-center gap-3 rounded-[20px] border border-[#E8EDF4] bg-[#FBFCFE] px-4 py-4 transition hover:bg-white">
                <Bot size={18} className="text-primary" />
                <span className="font-medium text-[var(--color-ink-700)]">Why This Signal</span>
              </Link>
              <Link href={`/dashboard/ai-insights/signals/${signals[0].id}/decision`} className="flex items-center gap-3 rounded-[20px] border border-[#E8EDF4] bg-[#FBFCFE] px-4 py-4 transition hover:bg-white">
                <Target size={18} className="text-[#D97706]" />
                <span className="font-medium text-[var(--color-ink-700)]">Approve / Reject</span>
              </Link>
              <Link href={`/dashboard/ai-insights/signals/${signals[0].id}/risk-preview`} className="flex items-center gap-3 rounded-[20px] border border-[#E8EDF4] bg-[#FBFCFE] px-4 py-4 transition hover:bg-white">
                <ShieldCheck size={18} className="text-[#16935C]" />
                <span className="font-medium text-[var(--color-ink-700)]">Risk Impact Preview</span>
              </Link>
              <Link href={`/dashboard/ai-insights/signals/${signals[0].id}/confirmed`} className="flex items-center gap-3 rounded-[20px] border border-[#E8EDF4] bg-[#FBFCFE] px-4 py-4 transition hover:bg-white">
                <CheckCircle2 size={18} className="text-[#16935C]" />
                <span className="font-medium text-[var(--color-ink-700)]">Execution Confirmation</span>
              </Link>
              <Link href={`/dashboard/ai-insights/signals/${signals[0].id}/rejected`} className="flex items-center gap-3 rounded-[20px] border border-[#E8EDF4] bg-[#FBFCFE] px-4 py-4 transition hover:bg-white">
                <XCircle size={18} className="text-[#E11D48]" />
                <span className="font-medium text-[var(--color-ink-700)]">Rejected Signal</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
