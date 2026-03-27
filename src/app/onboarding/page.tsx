import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BriefcaseBusiness,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import QuantraLogo from "@/components/QuantraLogo";

const onboardingSteps = [
  {
    title: "Welcome",
    description: "Get familiar with how Quantra will tailor your workspace.",
    active: true,
  },
  {
    title: "Risk Profile",
    description: "Define how aggressive or conservative your trading setup should be.",
  },
  {
    title: "Broker Connection",
    description: "Connect your broker or import the data source you want to use.",
  },
  {
    title: "Strategy Preferences",
    description: "Choose how you want AI assistance, approvals, and market focus to work.",
  },
  {
    title: "Notifications",
    description: "Select which alerts matter and where Quantra should reach you.",
  },
  {
    title: "Finish Setup",
    description: "Review everything and enter your dashboard with the right defaults.",
  },
];

const outcomeCards = [
  {
    title: "Risk-Aware Defaults",
    description: "We will shape your workspace around your comfort with exposure, drawdown, and approvals.",
    icon: ShieldCheck,
    accent: "from-[#EAF4FF] to-[#F8FBFF]",
  },
  {
    title: "Broker-Ready Workspace",
    description: "Your onboarding path will prepare Quantra for portfolio sync, trade routing, and live signals.",
    icon: BriefcaseBusiness,
    accent: "from-[#ECFBF4] to-[#F7FFFB]",
  },
  {
    title: "Sharper Alerts",
    description: "We will tune watchlists, signal sensitivity, and notification timing around your strategy.",
    icon: Bell,
    accent: "from-[#FFF7EA] to-[#FFFDF8]",
  },
];

export default function OnboardingWelcomePage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#F7FAFF_0%,#EEF4FB_100%)] px-6 py-8 md:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 rounded-[28px] border border-white/70 bg-white/85 px-6 py-5 shadow-[0_16px_45px_rgba(15,23,42,0.06)] backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <QuantraLogo />
            <div className="hidden h-10 w-px bg-[#E4EAF3] md:block" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6E7F97]">
                Onboarding
              </p>
              <p className="mt-1 text-sm text-[#7D8DA5]">
                Step 1 of 6. Let&apos;s shape your trading workspace before you start.
              </p>
            </div>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-2xl border border-[#DCE5F1] bg-white px-4 py-3 text-sm font-medium text-[#24324B] transition hover:bg-[#F7FAFD]"
          >
            Skip for now
          </Link>
        </header>

        <section className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
          <div className="overflow-hidden rounded-[34px] border border-[#DDE6F2] bg-[linear-gradient(135deg,#0F1B3D_0%,#1F47E2_58%,#63B5FF_100%)] p-8 text-white shadow-[0_28px_70px_rgba(31,71,226,0.22)] md:p-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
              <Sparkles size={14} />
              Personalized Setup
            </div>

            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-[3.35rem]">
              Welcome to Quantra.
              <span className="block text-white/80">We&apos;ll tailor the platform to how you trade.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/78 md:text-lg">
              This short setup will define your trading profile, preferred data connections, automation style,
              and alerting rules so the dashboard feels intentional from day one.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {outcomeCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.title}
                    className={`rounded-[24px] border border-white/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.08)_100%)] p-5 backdrop-blur`}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/12">
                      <Icon size={19} />
                    </div>
                    <h2 className="mt-4 text-lg font-semibold">{card.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-white/72">{card.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/onboarding/risk-profile"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 text-sm font-semibold text-[#1D3FDB] transition hover:bg-[#F3F7FF]"
              >
                Continue Setup
                <ArrowRight size={16} />
              </Link>

              <div className="inline-flex items-center rounded-2xl border border-white/18 bg-white/10 px-5 py-4 text-sm text-white/82">
                Estimated time: 3 to 5 minutes
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <section className="rounded-[30px] border border-[#E2E8F2] bg-white p-7 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#72839A]">
                    Setup Journey
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-[#24324B]">What comes next</h2>
                </div>
                <div className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-semibold text-primary">
                  6 steps
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {onboardingSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className={`rounded-[22px] border px-4 py-4 transition ${
                      step.active
                        ? "border-[#C9D8FF] bg-[#F4F8FF]"
                        : "border-[#E9EEF5] bg-[#FBFCFE]"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-semibold ${
                          step.active
                            ? "bg-primary text-white shadow-[0_10px_24px_rgba(61,109,242,0.18)]"
                            : "bg-white text-[#7C8CA3]"
                        }`}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-[#24324B]">{step.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-[#7E8EA4]">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[30px] border border-[#E2E8F2] bg-white p-7 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF4FF] text-primary">
                  <Target size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-[#24324B]">Why this matters</h2>
                  <p className="mt-1 text-sm text-[#7E8EA4]">
                    Quantra works best when the platform understands your operating style.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-7 text-[#5F7088]">
                <p>
                  Your onboarding choices will determine what the platform highlights first, which actions need your
                  approval, and how aggressive the AI recommendations should feel.
                </p>
                <p>
                  We&apos;re starting with a welcome step so the rest of the setup has a clear structure and feels like a
                  guided product experience instead of a settings dump.
                </p>
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
