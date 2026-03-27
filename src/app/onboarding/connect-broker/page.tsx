import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Database,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import QuantraLogo from "@/components/QuantraLogo";

const brokerOptions = [
  {
    name: "Interactive Brokers",
    detail: "Best for multi-asset portfolios, international markets, and deeper account sync.",
    badge: "Popular",
  },
  {
    name: "Alpaca",
    detail: "Fast paper/live trading setup for equities with API-friendly workflows.",
    badge: "API Ready",
  },
  {
    name: "Manual CSV Import",
    detail: "Use exported holdings and transaction files when direct integration is not available.",
    badge: "Fallback",
  },
];

const flowCards = [
  {
    title: "Broker Connection Status",
    description: "View whether the integration is healthy, pending, or needs attention.",
    href: "/onboarding/connect-broker/status",
    icon: CheckCircle2,
    tone: "bg-[#EEF8F0] text-[#16935C]",
  },
  {
    title: "Import Holdings",
    description: "Review synced positions or upload a portfolio snapshot to seed the account.",
    href: "/onboarding/connect-broker/import-holdings",
    icon: Wallet,
    tone: "bg-[#EEF4FF] text-primary",
  },
  {
    title: "Sync History",
    description: "Inspect recent sync runs, imported transactions, and freshness windows.",
    href: "/onboarding/connect-broker/sync-history",
    icon: RefreshCw,
    tone: "bg-[#FFF7EA] text-[#D97706]",
  },
  {
    title: "Connection Error",
    description: "Handle expired credentials, missing permissions, or reconnect flows.",
    href: "/onboarding/connect-broker/connection-error",
    icon: AlertTriangle,
    tone: "bg-[#FFF1F2] text-[#E11D48]",
  },
];

export default function ConnectBrokerPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#F7FAFF_0%,#EEF4FB_100%)] px-6 py-8 md:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="rounded-[28px] border border-white/70 bg-white/85 px-6 py-5 shadow-[0_16px_45px_rgba(15,23,42,0.06)] backdrop-blur">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <QuantraLogo />
              <div className="hidden h-10 w-px bg-[#E4EAF3] md:block" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E7F97]">Onboarding</p>
                <p className="mt-1 text-sm text-[#7D8DA5]">Step 3 of 6. Connect your broker or choose a fallback import path.</p>
              </div>
            </div>

            <div className="inline-flex items-center rounded-full bg-[#EEF4FF] px-4 py-2 text-sm font-semibold text-primary">
              Portfolio Connection
            </div>
          </div>
        </header>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-[34px] border border-[#DDE6F2] bg-[linear-gradient(135deg,#0F1B3D_0%,#17317D_42%,#2B73F7_100%)] p-8 text-white shadow-[0_28px_70px_rgba(23,49,125,0.22)] md:p-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/88">
              <Building2 size={14} />
              Broker Setup
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] md:text-[3.1rem]">
              Connect the account
              <span className="block text-white/78">that powers your portfolio view.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/76 md:text-lg">
              This step is where Quantra learns how to pull positions, transaction history, balances, and sync health.
              If a direct broker integration is not available yet, users can still start with imported holdings.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {brokerOptions.map((option) => (
                <div
                  key={option.name}
                  className="rounded-[24px] border border-white/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.08)_100%)] p-5 backdrop-blur"
                >
                  <div className="inline-flex rounded-full bg-white/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/88">
                    {option.badge}
                  </div>
                  <h2 className="mt-4 text-lg font-semibold">{option.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-white/72">{option.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/onboarding/risk-profile"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/18 bg-white/10 px-5 py-4 text-sm font-medium text-white transition hover:bg-white/16"
              >
                <ArrowLeft size={16} />
                Back
              </Link>

              <Link
                href="/onboarding/connect-broker/status"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 text-sm font-semibold text-[#1D3FDB] transition hover:bg-[#F3F7FF]"
              >
                Review Connection Status
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <section className="rounded-[30px] border border-[#E2E8F2] bg-white p-7 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-[#24324B]">What this step should cover</h2>
                  <p className="mt-1 text-sm text-[#7E8EA4]">The broker flow needs more than a connect button.</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {flowCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <Link
                      key={card.title}
                      href={card.href}
                      className="flex items-start gap-4 rounded-[22px] border border-[#E8EDF4] bg-[#FBFCFE] px-4 py-4 transition hover:border-[#D6E1F3] hover:bg-white"
                    >
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${card.tone}`}>
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-[#24324B]">{card.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-[#7E8EA4]">{card.description}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            <section className="rounded-[30px] border border-[#E2E8F2] bg-white p-7 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFBF4] text-[#16935C]">
                  <Database size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-[#24324B]">Success criteria</h2>
                  <p className="mt-1 text-sm text-[#7E8EA4]">What “done” should look like before moving on.</p>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-7 text-[#5F7088]">
                <p>A broker or import method is selected and the user understands what data will sync.</p>
                <p>Initial holdings can be pulled in or uploaded without confusion.</p>
                <p>There is a visible place to inspect sync freshness and resolve failed connections later.</p>
              </div>

              <Link
                href="/onboarding/connect-broker/import-holdings"
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-white transition hover:bg-primary-hover"
              >
                Continue to Import Holdings
                <ArrowRight size={16} />
              </Link>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
