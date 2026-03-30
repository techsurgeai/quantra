import TradingFlowShell from "@/components/trading/TradingFlowShell";
import { getPaperTradingSummary } from "@/server/paper-trading/store";

export default async function OpenOrdersPage() {
  const { openOrders } = await getPaperTradingSummary();

  return (
    <TradingFlowShell
      eyebrow="Open Orders"
      title="Track orders that are still live."
      description="Open orders is where users monitor what is working, queued, or waiting for triggers after the success state."
    >
      <section className="rounded-[28px] border border-[#E2E8F2] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.05)]">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b border-[#EEF2F7] text-xs uppercase tracking-[0.14em] text-[var(--color-ink-500)]">
                <th className="px-4 py-4 font-semibold">Order ID</th>
                <th className="px-4 py-4 font-semibold">Symbol</th>
                <th className="px-4 py-4 font-semibold">Side</th>
                <th className="px-4 py-4 font-semibold">Type</th>
                <th className="px-4 py-4 font-semibold">Qty</th>
                <th className="px-4 py-4 font-semibold">Limit</th>
                <th className="px-4 py-4 font-semibold">Status</th>
                <th className="px-4 py-4 font-semibold">Submitted</th>
              </tr>
            </thead>
            <tbody>
              {openOrders.map((order) => (
                <tr key={order.id} className="border-b border-[#F2F5FA] text-sm last:border-b-0">
                  <td className="px-4 py-4 font-semibold text-[var(--color-ink-800)]">{order.id}</td>
                  <td className="px-4 py-4 text-[var(--color-ink-700)]">{order.symbol}</td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${order.side === "Buy" ? "bg-[#EAFBF2] text-[#16935C]" : "bg-[#FFF1F2] text-[#E11D48]"}`}>
                      {order.side}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-[var(--color-ink-600)]">{order.type}</td>
                  <td className="px-4 py-4 text-[var(--color-ink-600)]">{order.quantity}</td>
                  <td className="px-4 py-4 text-[var(--color-ink-600)]">{order.limit}</td>
                  <td className="px-4 py-4 text-[var(--color-ink-800)]">{order.status}</td>
                  <td className="px-4 py-4 text-[var(--color-ink-600)]">{order.submittedAt}</td>
                </tr>
              ))}
              {openOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-sm text-[var(--color-ink-500)]">
                    No working paper orders yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </TradingFlowShell>
  );
}
