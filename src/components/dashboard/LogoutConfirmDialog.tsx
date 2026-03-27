"use client";

import { AlertTriangle, X } from "lucide-react";

export default function LogoutConfirmDialog({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 px-4">
      <div className="w-full max-w-md rounded-[24px] border border-[#E2E8F0] bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.18)]">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <AlertTriangle size={22} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#24324B]">Confirm Logout</h2>
              <p className="mt-1 text-sm text-[#7E8EA4]">
                Are you sure you want to log out of your Quantra account?
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[#94A3B8] transition hover:bg-[#F8FAFC] hover:text-[#475569]"
            aria-label="Close logout dialog"
          >
            <X size={18} />
          </button>
        </div>

        <div className="rounded-2xl bg-[#F8FAFD] px-4 py-3 text-sm text-[#607089]">
          You will be returned to the login screen and any unsaved UI changes on
          this page will be lost.
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#D9E2EC] bg-white px-4 py-3 text-sm font-medium text-[#334155] transition hover:bg-[#F8FAFC]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-[#EF4444] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#DC2626]"
          >
            Yes, Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
