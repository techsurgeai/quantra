import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl rounded-[28px] border border-[#E1E7F0] bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
        <h1 className="text-3xl font-semibold text-[var(--color-ink-800)]">Privacy Policy</h1>
        <p className="mt-4 text-sm leading-7 text-[var(--color-ink-600)]">
          This demo stores a temporary local session in your browser so the dashboard can stay unlocked while you explore the product. No backend user database or live identity service is connected in this prototype.
        </p>
        <p className="mt-4 text-sm leading-7 text-[var(--color-ink-600)]">
          Do not enter sensitive personal, brokerage, or banking data into this environment. For the current demo, use only the provided sample credentials on the login screen.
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
