import Link from "next/link";
import { AlertTriangle, ArrowLeft, RefreshCw, ShieldAlert } from "lucide-react";
import QuantraLogo from "@/components/QuantraLogo";

const errorReasons = [
  "Broker session expired and needs a fresh login handshake.",
  "Requested scopes are missing holdings or transaction-read permissions.",
  "The last sync returned an incomplete account snapshot.",
];

export default function ConnectionErrorPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#FFF8F8_0%,#FBEDEE_100%)] px-6 py-8 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[28px] border border-white/70 bg-white/85 px-6 py-5 shadow-[0_16px_45px_rgba(15,23,42,0.06)] backdrop-blur">
          <QuantraLogo size="small" />
        </div>

        <section className="mt-6 rounded-[34px] border border-[#F1D6DA] bg-white p-8 shadow-[0_28px_70px_rgba(127,29,29,0.08)] md:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF1F2] text-[#E11D48]">
            <AlertTriangle size={24} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#9C6A74]">Connection Error / Reconnect</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[#24324B]">Give the user a safe way back in.</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-[#6A7B92]">
            Failed broker connections should never strand the user. This state needs to explain the problem clearly and
            provide the next best action without losing context.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[24px] border border-[#F4D9DD] bg-[#FFF8F8] p-6">
              <div className="flex items-center gap-2 text-[#A61B3C]">
                <ShieldAlert size={18} />
                <span className="font-semibold">Possible causes</span>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-7 text-[#7A5660]">
                {errorReasons.map((reason) => (
                  <p key={reason}>{reason}</p>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] border border-[#F4D9DD] bg-white p-6">
              <div className="text-sm font-semibold text-[#24324B]">Recommended actions</div>
              <div className="mt-4 space-y-3 text-sm leading-7 text-[#5F7088]">
                <p>Reconnect broker credentials</p>
                <p>Retry the last sync</p>
                <p>Fallback to manual holdings import</p>
              </div>
              <button
                type="button"
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#E11D48] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#C5163E]"
              >
                <RefreshCw size={16} />
                Reconnect Broker
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/onboarding/connect-broker/sync-history"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E8CDD3] bg-white px-5 py-4 text-sm font-medium text-[#24324B] transition hover:bg-[#FFF8F8]"
            >
              <ArrowLeft size={16} />
              Back to Sync History
            </Link>
            <Link
              href="/onboarding/connect-broker"
              className="inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Return to Broker Setup
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
