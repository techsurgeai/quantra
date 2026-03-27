import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, ShieldCheck, Wifi } from "lucide-react";
import QuantraLogo from "@/components/QuantraLogo";

const statusItems = [
  { label: "Broker", value: "Interactive Brokers", tone: "bg-[#EEF4FF] text-primary" },
  { label: "Connection", value: "Connected", tone: "bg-[#ECFBF4] text-[#16935C]" },
  { label: "Last Sync", value: "2 minutes ago", tone: "bg-[#FFF7EA] text-[#D97706]" },
];

export default function BrokerStatusPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#F7FAFF_0%,#EEF4FB_100%)] px-6 py-8 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[28px] border border-white/70 bg-white/85 px-6 py-5 shadow-[0_16px_45px_rgba(15,23,42,0.06)] backdrop-blur">
          <QuantraLogo size="small" />
        </div>

        <section className="mt-6 rounded-[34px] border border-[#DDE6F2] bg-white p-8 shadow-[0_28px_70px_rgba(15,23,42,0.08)] md:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECFBF4] text-[#16935C]">
            <CheckCircle2 size={24} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#72839A]">Broker Connection Status</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[#24324B]">Connection health at a glance.</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[#6A7B92]">
            This screen gives the user confidence that Quantra is actually connected, syncing, and ready to bring in
            holdings and transaction history.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {statusItems.map((item) => (
              <div key={item.label} className="rounded-[24px] border border-[#E8EDF4] bg-[#FBFCFE] p-5">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#8090A6]">{item.label}</div>
                <div className={`mt-4 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${item.tone}`}>{item.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-[#E8EDF4] bg-[#FBFCFE] p-5">
              <div className="flex items-center gap-2 text-[#24324B]">
                <Wifi size={17} />
                <span className="font-semibold">API Reachability</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#7E8EA4]">Permissions look valid and the broker endpoint is responding normally.</p>
            </div>
            <div className="rounded-[24px] border border-[#E8EDF4] bg-[#FBFCFE] p-5">
              <div className="flex items-center gap-2 text-[#24324B]">
                <Clock3 size={17} />
                <span className="font-semibold">Freshness Window</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#7E8EA4]">Last successful refresh was recent enough for dashboard balances and portfolio views.</p>
            </div>
            <div className="rounded-[24px] border border-[#E8EDF4] bg-[#FBFCFE] p-5">
              <div className="flex items-center gap-2 text-[#24324B]">
                <ShieldCheck size={17} />
                <span className="font-semibold">Permissions Scope</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#7E8EA4]">Read-only access is enabled for balances, holdings, and historical account activity.</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/onboarding/connect-broker"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#DCE5F1] bg-white px-5 py-4 text-sm font-medium text-[#24324B] transition hover:bg-[#F7FAFD]"
            >
              <ArrowLeft size={16} />
              Back to Broker Setup
            </Link>
            <Link
              href="/onboarding/connect-broker/import-holdings"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Continue to Import Holdings
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
