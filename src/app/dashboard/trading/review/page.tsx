import Link from "next/link";
import { AlertTriangle, ArrowRight, ShieldCheck } from "lucide-react";
import TradingFlowShell from "@/components/trading/TradingFlowShell";

export default function ReviewOrderPage() {
  return (
    <TradingFlowShell
      eyebrow="Review Order"
      title="Let the user confirm the order with confidence."
      description="This screen is where final risk, sizing, and order details are checked before submission."
      backHref="/dashboard/trading/place"
      backLabel="Back to Place Trade"
    >
      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">Order summary</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-[20px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Symbol</div><div className="mt-2 text-lg font-semibold text-[var(--color-ink-800)]">NVDA</div></div>
            <div className="rounded-[20px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Side</div><div className="mt-2 text-lg font-semibold text-[#16935C]">Buy</div></div>
            <div className="rounded-[20px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Type</div><div className="mt-2 text-lg font-semibold text-[var(--color-ink-800)]">Limit</div></div>
            <div className="rounded-[20px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Quantity</div><div className="mt-2 text-lg font-semibold text-[var(--color-ink-800)]">25 shares</div></div>
            <div className="rounded-[20px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Limit price</div><div className="mt-2 text-lg font-semibold text-[var(--color-ink-800)]">$534.00</div></div>
            <div className="rounded-[20px] bg-[#FBFCFE] p-4"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Estimated total</div><div className="mt-2 text-lg font-semibold text-[var(--color-ink-800)]">$13,354.50</div></div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard/trading/success"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Submit Order
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/dashboard/trading/failed"
              className="inline-flex items-center justify-center rounded-2xl border border-[#F0D7DB] bg-white px-5 py-4 text-sm font-medium text-[#B4234D] transition hover:bg-[#FFF7F8]"
            >
              Preview Failure State
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">Risk checks</h2>
                <p className="text-sm text-[var(--color-ink-500)]">These should be visible before submit.</p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm leading-7 text-[var(--color-ink-600)]">
              <p>Position size is within the configured capital limit.</p>
              <p>This order does not breach current daily loss or sector exposure rules.</p>
              <p>Manual approval is still required because notional exceeds the fast-execute threshold.</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#F3E3C7] bg-[#FFF9EE] p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF0C9] text-[#D97706]">
                <AlertTriangle size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">Why review matters</h2>
                <p className="text-sm text-[var(--color-ink-500)]">This is the trust-building step.</p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm leading-7 text-[var(--color-ink-600)]">
              <p>Users need one place to catch wrong symbols, wrong side, and accidental size changes.</p>
              <p>For a trading platform, this is where compliance, suitability, and risk guardrails become visible.</p>
            </div>
          </div>
        </div>
      </section>
    </TradingFlowShell>
  );
}
