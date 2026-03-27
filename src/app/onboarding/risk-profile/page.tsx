import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import QuantraLogo from "@/components/QuantraLogo";

export default function RiskProfilePlaceholderPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#F7FAFF_0%,#EEF4FB_100%)] px-6 py-8 md:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-[28px] border border-white/70 bg-white/85 px-6 py-5 shadow-[0_16px_45px_rgba(15,23,42,0.06)] backdrop-blur">
          <QuantraLogo size="small" />
        </div>

        <section className="mt-6 rounded-[34px] border border-[#DDE6F2] bg-white p-8 shadow-[0_28px_70px_rgba(15,23,42,0.08)] md:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
            <ShieldCheck size={24} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#72839A]">Step 2 of 6</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-[#24324B]">Risk profile is next.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#6A7B92]">
            This placeholder is ready to hand the user into the broker setup flow once the risk-profile questions are
            completed.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/onboarding"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#DCE5F1] bg-white px-5 py-4 text-sm font-medium text-[#24324B] transition hover:bg-[#F7FAFD]"
            >
              <ArrowLeft size={16} />
              Back to Welcome
            </Link>

            <Link
              href="/onboarding/connect-broker"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              Continue to Broker Setup
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
