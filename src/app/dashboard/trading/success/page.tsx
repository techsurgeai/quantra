import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3 } from "lucide-react";
import TradingFlowShell from "@/components/trading/TradingFlowShell";

export default function OrderSuccessPage() {
  return (
    <TradingFlowShell
      eyebrow="Order Success"
      title="Confirm the order was accepted."
      description="A success page should reassure the user, show the submitted order reference, and point them to the right tracking view."
      backHref="/dashboard/trading/review"
      backLabel="Back to Review"
    >
      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[30px] border border-[#D9EEDD] bg-[linear-gradient(135deg,#EFFBF3_0%,#FFFFFF_100%)] p-7 shadow-[0_20px_50px_rgba(21,185,121,0.10)]">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAFBF2] text-[#16935C]">
            <CheckCircle2 size={24} />
          </div>
          <h2 className="mt-5 text-3xl font-semibold text-[var(--color-ink-800)]">Order submitted successfully.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-ink-600)]">
            NVDA buy limit order for 25 shares at $534.00 has been accepted and is now waiting in the order queue.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-[22px] bg-white p-4 shadow-[0_8px_20px_rgba(15,23,42,0.04)]"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Order ID</div><div className="mt-2 text-lg font-semibold text-[var(--color-ink-800)]">ORD-1032</div></div>
            <div className="rounded-[22px] bg-white p-4 shadow-[0_8px_20px_rgba(15,23,42,0.04)]"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Status</div><div className="mt-2 text-lg font-semibold text-[#16935C]">Working</div></div>
            <div className="rounded-[22px] bg-white p-4 shadow-[0_8px_20px_rgba(15,23,42,0.04)]"><div className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">Submitted</div><div className="mt-2 text-lg font-semibold text-[var(--color-ink-800)]">09:52 AM</div></div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
                <Clock3 size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink-800)]">Next actions</h2>
                <p className="text-sm text-[var(--color-ink-500)]">Where the user naturally goes from here.</p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              <Link href="/dashboard/trading/open-orders" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover">
                Go to Open Orders
                <ArrowRight size={16} />
              </Link>
              <Link href="/dashboard/trading/order-history" className="inline-flex items-center justify-center rounded-2xl border border-[#D9E3EF] bg-white px-5 py-4 text-sm font-medium text-[var(--color-ink-700)] transition hover:bg-[#F8FAFD]">
                View Order History
              </Link>
            </div>
          </div>
        </div>
      </section>
    </TradingFlowShell>
  );
}
