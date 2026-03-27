import Link from "next/link";
import { AlertTriangle, ArrowRight, ShieldAlert } from "lucide-react";
import TradingFlowShell from "@/components/trading/TradingFlowShell";

export default function OrderFailedPage() {
  return (
    <TradingFlowShell
      eyebrow="Order Failed"
      title="Explain the rejection and give the user a way forward."
      description="Failed orders should never feel like dead ends. This page turns a rejection into a clear recovery path."
      backHref="/dashboard/trading/review"
      backLabel="Back to Review"
    >
      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[30px] border border-[#F1D6DA] bg-[linear-gradient(135deg,#FFF7F8_0%,#FFFFFF_100%)] p-7 shadow-[0_20px_50px_rgba(225,29,72,0.10)]">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF1F2] text-[#E11D48]">
            <AlertTriangle size={24} />
          </div>
          <h2 className="mt-5 text-3xl font-semibold text-[var(--color-ink-800)]">Order rejected before routing.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-ink-600)]">
            The NVDA order could not be placed because the limit price falls outside the configured risk guardrail for this symbol during the current volatility regime.
          </p>

          <div className="mt-6 rounded-[24px] border border-[#F4D9DD] bg-white p-5">
            <div className="text-sm font-semibold text-[var(--color-ink-800)]">Likely causes</div>
            <div className="mt-3 space-y-2 text-sm leading-7 text-[var(--color-ink-600)]">
              <p>Price moved materially away from the selected limit.</p>
              <p>Account buying power or policy constraints blocked the order.</p>
              <p>Pre-trade risk checks failed based on the latest market data snapshot.</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF1F2] text-[#E11D48]">
                <ShieldAlert size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">Recovery actions</h2>
                <p className="text-sm text-[var(--color-ink-500)]">Guide the next best move.</p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              <Link href="/dashboard/trading/place" className="inline-flex items-center justify-center rounded-2xl border border-[#D9E3EF] bg-white px-5 py-4 text-sm font-medium text-[var(--color-ink-700)] transition hover:bg-[#F8FAFD]">
                Edit Order Parameters
              </Link>
              <Link href="/dashboard/trading/order-history" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover">
                Go to Order History
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TradingFlowShell>
  );
}
