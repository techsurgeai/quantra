import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock3, RefreshCw } from "lucide-react";
import QuantraLogo from "@/components/QuantraLogo";

const syncEvents = [
  { title: "Initial holdings import", time: "Today, 09:42", status: "Completed" },
  { title: "Transaction history backfill", time: "Today, 09:46", status: "In progress" },
  { title: "Balance refresh", time: "Today, 09:47", status: "Completed" },
];

export default function SyncHistoryPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#F7FAFF_0%,#EEF4FB_100%)] px-6 py-8 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[28px] border border-white/70 bg-white/85 px-6 py-5 shadow-[0_16px_45px_rgba(15,23,42,0.06)] backdrop-blur">
          <QuantraLogo size="small" />
        </div>

        <section className="mt-6 rounded-[34px] border border-[#DDE6F2] bg-white p-8 shadow-[0_28px_70px_rgba(15,23,42,0.08)] md:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF7EA] text-[#D97706]">
            <RefreshCw size={24} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#72839A]">Sync History</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[#24324B]">Show what has synced and when.</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[#6A7B92]">
            A trading platform needs visible sync history so the user can trust data freshness and understand whether
            holdings, balances, and transactions are current.
          </p>

          <div className="mt-8 space-y-4">
            {syncEvents.map((event) => (
              <div key={`${event.title}-${event.time}`} className="flex items-center justify-between rounded-[22px] border border-[#E8EDF4] bg-[#FBFCFE] px-5 py-4">
                <div className="min-w-0">
                  <div className="text-base font-semibold text-[#24324B]">{event.title}</div>
                  <div className="mt-1 flex items-center gap-2 text-sm text-[#7E8EA4]">
                    <Clock3 size={14} />
                    {event.time}
                  </div>
                </div>
                <div
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    event.status === "Completed"
                      ? "bg-[#ECFBF4] text-[#16935C]"
                      : "bg-[#FFF7EA] text-[#D97706]"
                  }`}
                >
                  {event.status}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[24px] border border-[#E8EDF4] bg-[#FBFCFE] p-6 text-sm leading-7 text-[#5F7088]">
            This screen is where we would later add retry controls, sync logs, stale-data warnings, and account-level
            audit detail.
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/onboarding/connect-broker/import-holdings"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#DCE5F1] bg-white px-5 py-4 text-sm font-medium text-[#24324B] transition hover:bg-[#F7FAFD]"
            >
              <ArrowLeft size={16} />
              Back to Import Holdings
            </Link>
            <Link
              href="/onboarding/connect-broker/connection-error"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              View Error / Reconnect State
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
