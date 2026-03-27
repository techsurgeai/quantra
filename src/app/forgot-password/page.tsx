import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-xl rounded-[28px] border border-[#E1E7F0] bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
        <h1 className="text-3xl font-semibold text-[var(--color-ink-800)]">Reset your password</h1>
        <p className="mt-3 text-sm leading-6 text-[var(--color-ink-500)]">
          This prototype does not send password reset emails yet. Use the demo login on the home page to access the dashboard.
        </p>
        <div className="mt-6 rounded-2xl bg-[var(--color-primary-light)] px-4 py-4 text-sm text-[var(--color-ink-700)]">
          Demo account: <strong>johndoe@gmail.com</strong> / <strong>quantra123</strong>
        </div>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
        >
          Back to Login
        </Link>
      </div>
    </main>
  );
}
