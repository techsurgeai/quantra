"use server";

import { redirect } from "next/navigation";
import { submitPaperOrder, toggleWatchlistSymbol } from "@/server/paper-trading/store";

export async function submitPaperTradeAction(formData: FormData) {
  const symbol = String(formData.get("symbol") ?? "").toUpperCase();
  const sideValue = String(formData.get("side") ?? "Buy");
  const quantityValue = Number(formData.get("quantity") ?? 10);

  const order = await submitPaperOrder({
    symbol,
    side: sideValue === "Sell" ? "Sell" : "Buy",
    quantity: Number.isFinite(quantityValue) ? quantityValue : 10,
    type: "Market",
  });

  redirect(`/dashboard/trading/success?orderId=${order.id}`);
}

export async function toggleWatchlistAction(formData: FormData) {
  const symbol = String(formData.get("symbol") ?? "").toUpperCase();
  await toggleWatchlistSymbol(symbol);
}
