import Link from "next/link";
import { ArrowRight, Calculator, ChevronDown, Wallet } from "lucide-react";
import TradingFlowShell from "@/components/trading/TradingFlowShell";

export default function PlaceTradePage() {
  return (
    <TradingFlowShell
      eyebrow="Place Trade"
      title="Capture the order before it is reviewed."
      description="This is where a user chooses side, order type, size, and execution constraints before moving into the review screen."
    >
      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--color-ink-700)]">Symbol</label>
              <div className="rounded-2xl border border-[#DCE5F1] bg-[#FBFCFE] px-4 py-3 text-sm font-semibold text-[var(--color-ink-800)]">NVDA</div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--color-ink-700)]">Side</label>
              <div className="flex rounded-2xl bg-[#F4F7FB] p-1">
                <div className="flex-1 rounded-2xl bg-[#EAFBF2] px-4 py-3 text-center text-sm font-semibold text-[#16935C]">Buy</div>
                <div className="flex-1 px-4 py-3 text-center text-sm font-medium text-[var(--color-ink-500)]">Sell</div>
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--color-ink-700)]">Order Type</label>
              <div className="flex items-center justify-between rounded-2xl border border-[#DCE5F1] bg-[#FBFCFE] px-4 py-3 text-sm text-[var(--color-ink-700)]">
                <span>Limit</span>
                <ChevronDown size={16} />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--color-ink-700)]">Quantity</label>
              <div className="rounded-2xl border border-[#DCE5F1] bg-[#FBFCFE] px-4 py-3 text-sm text-[var(--color-ink-800)]">25 shares</div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--color-ink-700)]">Limit Price</label>
              <div className="rounded-2xl border border-[#DCE5F1] bg-[#FBFCFE] px-4 py-3 text-sm text-[var(--color-ink-800)]">$534.00</div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[var(--color-ink-700)]">Time In Force</label>
              <div className="flex items-center justify-between rounded-2xl border border-[#DCE5F1] bg-[#FBFCFE] px-4 py-3 text-sm text-[var(--color-ink-700)]">
                <span>Day</span>
                <ChevronDown size={16} />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard/trading/review"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Continue to Review
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/dashboard/trading/trades/NVDA"
              className="inline-flex items-center justify-center rounded-2xl border border-[#D9E3EF] bg-white px-5 py-4 text-sm font-medium text-[var(--color-ink-700)] transition hover:bg-[#F8FAFD]"
            >
              Back to Trade Detail
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
                <Calculator size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">Estimated cost</h2>
                <p className="text-sm text-[var(--color-ink-500)]">Pre-trade sizing snapshot.</p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between"><span className="text-[var(--color-ink-500)]">Notional</span><span className="font-semibold text-[var(--color-ink-800)]">$13,350.00</span></div>
              <div className="flex items-center justify-between"><span className="text-[var(--color-ink-500)]">Estimated fees</span><span className="font-semibold text-[var(--color-ink-800)]">$4.50</span></div>
              <div className="flex items-center justify-between"><span className="text-[var(--color-ink-500)]">Buying power impact</span><span className="font-semibold text-[var(--color-ink-800)]">2.2%</span></div>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ECFBF4] text-[#16935C]">
                <Wallet size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">Execution notes</h2>
                <p className="text-sm text-[var(--color-ink-500)]">What this screen should protect against.</p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm leading-7 text-[var(--color-ink-600)]">
              <p>Make symbol, side, and order type easy to verify before review.</p>
              <p>Show cost and buying-power impact before submission to reduce avoidable mistakes.</p>
              <p>Keep this step lightweight so review remains the real confirmation point.</p>
            </div>
          </div>
        </div>
      </section>
    </TradingFlowShell>
  );
}
