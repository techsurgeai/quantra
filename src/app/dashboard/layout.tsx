import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import { getHeaderMarketSnapshot } from "@/lib/market-data";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const hasSession = cookieStore.get("quantra-auth-session")?.value === "authenticated";

  if (!hasSession) {
    redirect("/");
  }

  const headerSnapshot = await getHeaderMarketSnapshot();

  return (
    <div className="min-h-screen bg-[var(--color-app-bg)]">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Header {...headerSnapshot} />
          <main className="flex-1 overflow-y-auto px-5 pb-6 pt-4 md:px-8 md:pb-8 md:pt-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
