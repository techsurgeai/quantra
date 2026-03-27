import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const hasSession = cookieStore.get("quantra-auth-session")?.value === "authenticated";

  if (!hasSession) {
    redirect("/");
  }

  return <>{children}</>;
}
