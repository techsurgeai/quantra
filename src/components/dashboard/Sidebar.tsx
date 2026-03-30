"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import QuantraLogo from "@/components/QuantraLogo";
import LogoutConfirmDialog from "@/components/dashboard/LogoutConfirmDialog";
import { clearSession } from "@/lib/auth";
import {
  BarChart2,
  CircleCheckBig,
  ClipboardList,
  LayoutGrid,
  LineChart,
  Power,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";

const primaryItems = [
  { label: "Overview", href: "/dashboard", icon: CircleCheckBig },
  { label: "Markets", href: "/dashboard/markets", icon: LineChart },
  { label: "Reports", href: "/dashboard/reports", icon: ClipboardList },
  { label: "Trading", href: "/dashboard/trading", icon: LayoutGrid },
  { label: "AI Insights", href: "/dashboard/ai-insights", icon: BarChart2 },
  { label: "Risk Management", href: "/dashboard/risk-management", icon: Users },
];

const supportItems = [
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const renderItem = (
    item: { label: string; href: string; icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }> },
    activeOverride?: boolean,
  ) => {
    const isActive = activeOverride ?? pathname === item.href;
    const Icon = item.icon;

    return (
      <Link
        key={`${item.label}-${item.href}`}
        href={item.href}
        className={`flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition ${
          isActive
            ? "bg-primary text-white shadow-[0_14px_30px_rgba(61,109,242,0.22)]"
            : "text-[var(--color-ink-600)] hover:bg-white hover:text-[var(--color-ink-800)]"
        }`}
      >
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-xl ${
            isActive ? "bg-white/16" : "bg-white text-[var(--color-ink-500)]"
          }`}
        >
          <Icon size={16} strokeWidth={1.9} />
        </span>
        {item.label}
      </Link>
    );
  };

  return (
    <>
      <aside className="flex w-[255px] shrink-0 flex-col border-r border-[#E2E8F2] bg-[#F7F9FD] px-4 py-5">
        <div className="mb-8 rounded-[20px] bg-white px-4 py-4 shadow-[0_8px_20px_rgba(15,23,42,0.04)]">
          <QuantraLogo size="small" />
        </div>

        <div className="mb-6">
          <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-ink-500)]">
            Menu
          </div>
          <nav className="space-y-2">
            {primaryItems.map((item) =>
              renderItem(item, item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href)),
            )}
          </nav>
        </div>

        <div className="mb-6">
          <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-ink-500)]">
            Tools
          </div>
          <nav className="space-y-2">
            {supportItems.map((item) =>
              renderItem(item, item.href === "/dashboard/settings" ? pathname.startsWith(item.href) : false),
            )}
          </nav>
        </div>

        <div className="mt-auto rounded-[24px] bg-[#141821] p-4 text-white shadow-[0_18px_35px_rgba(15,23,42,0.16)]">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">
            <Sparkles size={18} />
          </div>
          <h3 className="text-lg font-semibold">Upgrade Quantra Pro</h3>
          <p className="mt-2 text-sm leading-6 text-white/65">
            Unlock richer AI signals, faster reports, and more advanced automation controls.
          </p>
          <button className="mt-5 w-full rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover">
            Upgrade $30
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowLogoutDialog(true)}
          className="mt-4 flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium text-[var(--color-ink-600)] transition hover:bg-white hover:text-[var(--color-ink-800)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[var(--color-ink-500)]">
            <Power size={16} strokeWidth={1.9} />
          </span>
          Logout
        </button>
      </aside>

      <LogoutConfirmDialog
        open={showLogoutDialog}
        onClose={() => setShowLogoutDialog(false)}
        onConfirm={() => {
          clearSession();
          router.push("/");
        }}
      />
    </>
  );
}
