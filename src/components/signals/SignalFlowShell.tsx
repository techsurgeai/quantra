import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SignalFlowShell({
  eyebrow,
  title,
  description,
  children,
  backHref = "/dashboard/ai-insights",
  backLabel = "Back to AI Insights",
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-ink-500)]">{eyebrow}</p>
          <h1 className="mt-2 text-[2.1rem] font-semibold text-[var(--color-ink-800)]">{title}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--color-ink-500)]">{description}</p>
        </div>

        <Link
          href={backHref}
          className="inline-flex items-center gap-2 rounded-2xl border border-[#D9E3EF] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink-700)] shadow-[0_8px_20px_rgba(15,23,42,0.04)] transition hover:bg-[#F8FAFD]"
        >
          <ArrowLeft size={16} />
          {backLabel}
        </Link>
      </div>

      {children}
    </div>
  );
}
