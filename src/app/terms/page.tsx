import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl rounded-[28px] border border-[#E1E7F0] bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
        <h1 className="text-3xl font-semibold text-[var(--color-ink-800)]">Terms of Use</h1>
        <p className="mt-4 text-sm leading-7 text-[var(--color-ink-600)]">
          Quantra is currently a demo product experience. The trading data, insights, and automation controls shown in the interface are illustrative and should not be treated as live brokerage functionality or investment advice.
        </p>
        <p className="mt-4 text-sm leading-7 text-[var(--color-ink-600)]">
          Access to the dashboard is provided for demonstration purposes only, and account actions in this prototype do not create real financial accounts or execute real market orders.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
