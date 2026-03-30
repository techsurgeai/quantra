import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  FileClock,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import TradingFlowShell from "@/components/trading/TradingFlowShell";
import { getTradingPageData } from "@/lib/trading";

export default async function TradingPage() {
  const { instruments, openOrders, orderHistory, metrics } = await getTradingPageData();

  return (
    <TradingFlowShell
      eyebrow="Trading Workflow"
      title="Trading actions need their own flow."
      description="This section now connects idea review, order placement, pre-trade review, success and failure outcomes, plus order tracking after submission."
      backHref="/dashboard"
      backLabel="Back to Overview"
    >
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[30px] border border-[#DFE7F2] bg-[linear-gradient(135deg,#0F1B3D_0%,#2046E1_56%,#65B7FF_100%)] p-7 text-white shadow-[0_24px_60px_rgba(32,70,225,0.22)]">
          <div className="inline-flex rounded-full bg-white/12 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white/88">
            Execution Layer
          </div>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em]">
            From signal to submitted order,
            <span className="block text-white/78">without losing context.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76">
            The user should be able to inspect a trade, place it, review the risk and order details, then understand
            whether it succeeded or failed and where to track it afterward.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <div className="rounded-[22px] border border-white/14 bg-white/10 p-4">
              <div className="text-sm font-semibold">Trade Detail</div>
              <div className="mt-2 text-sm leading-6 text-white/74">Inspect thesis, confidence, price, and context before acting.</div>
            </div>
            <div className="rounded-[22px] border border-white/14 bg-white/10 p-4">
              <div className="text-sm font-semibold">Review Order</div>
              <div className="mt-2 text-sm leading-6 text-white/74">See sizing, routing, fees, and risk controls before submit.</div>
            </div>
            <div className="rounded-[22px] border border-white/14 bg-white/10 p-4">
              <div className="text-sm font-semibold">Track Outcome</div>
              <div className="mt-2 text-sm leading-6 text-white/74">Move into open orders or history depending on what happened.</div>
            </div>
          </div>
        </div>

        <div className="rounded-[30px] border border-[#E2E8F2] bg-white p-7 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-ink-500)]">Flow Placement</p>
              <h2 className="mt-2 text-2xl font-semibold text-[var(--color-ink-800)]">Where this belongs</h2>
            </div>
            <div className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-semibold text-primary">Dashboard</div>
          </div>

          <div className="mt-5 space-y-3 text-sm leading-7 text-[var(--color-ink-600)]">
            <p>This flow belongs inside `Trading` under the dashboard because it starts after onboarding, once the user is already connected and ready to act on positions or signals.</p>
            <p>The natural route tree is `dashboard/trading`, then `trade detail`, `place`, `review`, outcome pages, and tracking pages for open orders and order history.</p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard/trading/place"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Start Trade Flow
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/dashboard/trading/open-orders"
              className="inline-flex items-center justify-center rounded-2xl border border-[#D9E3EF] bg-white px-5 py-4 text-sm font-medium text-[var(--color-ink-700)] transition hover:bg-[#F8FAFD]"
            >
              View Open Orders
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">Trade Detail Entry Points</h2>
              <p className="mt-1 text-sm text-[var(--color-ink-500)]">Every idea can now open into its own detail view before execution.</p>
            </div>
            <div className="rounded-full bg-[#F4F7FB] px-3 py-1 text-xs font-medium text-[var(--color-ink-500)]">
              {instruments.length} ideas
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {instruments.map((instrument) => (
              <div key={instrument.symbol} className="flex items-center justify-between rounded-[22px] border border-[#E8EDF4] bg-[#FBFCFE] px-5 py-4">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="text-lg font-semibold text-[var(--color-ink-800)]">{instrument.symbol}</div>
                    <div className={`rounded-full px-3 py-1 text-xs font-semibold ${instrument.side === "Buy" ? "bg-[#EAFBF2] text-[#16935C]" : "bg-[#FFF1F2] text-[#E11D48]"}`}>
                      {instrument.side}
                    </div>
                  </div>
                  <p className="mt-1 text-sm text-[var(--color-ink-500)]">{instrument.name}</p>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-ink-600)]">{instrument.thesis}</p>
                </div>

                <div className="ml-4 flex shrink-0 flex-col items-end gap-3">
                  <div className="text-right">
                    <div className="text-lg font-semibold text-[var(--color-ink-800)]">{instrument.price}</div>
                    <div className="text-sm text-[#16935C]">{instrument.change}</div>
                  </div>
                  <Link
                    href={`/dashboard/trading/trades/${instrument.symbol}`}
                    className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
                  >
                    Open Trade Detail
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-[var(--color-ink-800)]">Flow States</h2>
                <p className="mt-1 text-sm text-[var(--color-ink-500)]">Outcome and tracking pages that complete the trading journey.</p>
              </div>
              <div className="rounded-full bg-[#F4F7FB] px-3 py-1 text-xs font-medium text-[var(--color-ink-500)]">
                4 states
              </div>
            </div>

            <div className="space-y-3">
              <Link href="/dashboard/trading/review" className="flex items-center gap-3 rounded-[20px] border border-[#E8EDF4] bg-[#FBFCFE] px-4 py-4 transition hover:bg-white">
                <ShieldCheck size={18} className="text-primary" />
                <span className="font-medium text-[var(--color-ink-700)]">Review Order</span>
              </Link>
              <Link href="/dashboard/trading/success" className="flex items-center gap-3 rounded-[20px] border border-[#E8EDF4] bg-[#FBFCFE] px-4 py-4 transition hover:bg-white">
                <CheckCircle2 size={18} className="text-[#16935C]" />
                <span className="font-medium text-[var(--color-ink-700)]">Order Success</span>
              </Link>
              <Link href="/dashboard/trading/failed" className="flex items-center gap-3 rounded-[20px] border border-[#E8EDF4] bg-[#FBFCFE] px-4 py-4 transition hover:bg-white">
                <XCircle size={18} className="text-[#E11D48]" />
                <span className="font-medium text-[var(--color-ink-700)]">Order Failed / Rejected</span>
              </Link>
              <Link href="/dashboard/trading/order-history" className="flex items-center gap-3 rounded-[20px] border border-[#E8EDF4] bg-[#FBFCFE] px-4 py-4 transition hover:bg-white">
                <FileClock size={18} className="text-[#D97706]" />
                <span className="font-medium text-[var(--color-ink-700)]">Order History</span>
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
                <BriefcaseBusiness size={18} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[var(--color-ink-800)]">Tracking Snapshot</h3>
                <p className="text-sm text-[var(--color-ink-500)]">Current order queues and recent outcomes.</p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Link href="/dashboard/trading/open-orders" className="rounded-[22px] border border-[#E8EDF4] bg-[#FBFCFE] p-5 transition hover:bg-white">
                <div className="flex items-center gap-2 text-[var(--color-ink-700)]">
                  <Clock3 size={16} />
                  <span className="font-semibold">Open Orders</span>
                </div>
                <div className="mt-3 text-3xl font-semibold text-[var(--color-ink-800)]">{openOrders.length}</div>
                <p className="mt-2 text-sm text-[var(--color-ink-500)]">Orders still working, queued, or waiting for triggers.</p>
              </Link>
              <Link href="/dashboard/trading/order-history" className="rounded-[22px] border border-[#E8EDF4] bg-[#FBFCFE] p-5 transition hover:bg-white">
                <div className="flex items-center gap-2 text-[var(--color-ink-700)]">
                  <FileClock size={16} />
                  <span className="font-semibold">Order History</span>
                </div>
                <div className="mt-3 text-3xl font-semibold text-[var(--color-ink-800)]">{orderHistory.length}</div>
                <p className="mt-2 text-sm text-[var(--color-ink-500)]">Filled, rejected, or cancelled paper orders for audit and review.</p>
              </Link>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[22px] border border-[#E8EDF4] bg-[#FBFCFE] p-5">
                <div className="text-sm font-semibold text-[var(--color-ink-700)]">Filled paper trades</div>
                <div className="mt-3 text-3xl font-semibold text-[var(--color-ink-800)]">{metrics.totalTrades}</div>
                <p className="mt-2 text-sm text-[var(--color-ink-500)]">Persisted to the local MVP paper book.</p>
              </div>
              <div className="rounded-[22px] border border-[#E8EDF4] bg-[#FBFCFE] p-5">
                <div className="text-sm font-semibold text-[var(--color-ink-700)]">Win rate</div>
                <div className="mt-3 text-3xl font-semibold text-[var(--color-ink-800)]">{metrics.winRate}%</div>
                <p className="mt-2 text-sm text-[var(--color-ink-500)]">Calculated from current marks versus filled paper entries.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </TradingFlowShell>
  );
}
