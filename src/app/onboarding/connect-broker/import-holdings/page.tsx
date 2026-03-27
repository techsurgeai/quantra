import Link from "next/link";
import { ArrowLeft, ArrowRight, FileSpreadsheet, Layers3, Upload, Wallet } from "lucide-react";
import QuantraLogo from "@/components/QuantraLogo";

const importMethods = [
  {
    title: "Auto-sync from broker",
    description: "Use the connected integration to pull positions, cost basis, and available cash.",
    icon: Wallet,
  },
  {
    title: "Upload holdings file",
    description: "Import a CSV snapshot if live broker connectivity is still pending or limited.",
    icon: Upload,
  },
  {
    title: "Map account structure",
    description: "Review how portfolios, sub-accounts, and asset groups should appear inside Quantra.",
    icon: Layers3,
  },
];

export default function ImportHoldingsPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#F7FAFF_0%,#EEF4FB_100%)] px-6 py-8 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[28px] border border-white/70 bg-white/85 px-6 py-5 shadow-[0_16px_45px_rgba(15,23,42,0.06)] backdrop-blur">
          <QuantraLogo size="small" />
        </div>

        <section className="mt-6 rounded-[34px] border border-[#DDE6F2] bg-white p-8 shadow-[0_28px_70px_rgba(15,23,42,0.08)] md:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
            <FileSpreadsheet size={24} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#72839A]">Import Holdings</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[#24324B]">Bring the portfolio into Quantra.</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[#6A7B92]">
            After the broker is connected, the next job is making sure positions and balances land in a way the user can
            trust before any AI insight or reporting depends on them.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {importMethods.map((method) => {
              const Icon = method.icon;

              return (
                <div key={method.title} className="rounded-[24px] border border-[#E8EDF4] bg-[#FBFCFE] p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
                    <Icon size={18} />
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-[#24324B]">{method.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#7E8EA4]">{method.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-[24px] border border-[#E8EDF4] bg-[#FBFCFE] p-6">
            <div className="text-sm font-semibold text-[#24324B]">Recommended import checks</div>
            <div className="mt-4 space-y-3 text-sm leading-7 text-[#5F7088]">
              <p>Confirm the number of positions matches the source account.</p>
              <p>Show missing symbols or unsupported assets before the user proceeds.</p>
              <p>Make cost basis and cash balances visible enough to catch sync mistakes early.</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/onboarding/connect-broker/status"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#DCE5F1] bg-white px-5 py-4 text-sm font-medium text-[#24324B] transition hover:bg-[#F7FAFD]"
            >
              <ArrowLeft size={16} />
              Back to Status
            </Link>
            <Link
              href="/onboarding/connect-broker/sync-history"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Continue to Sync History
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
