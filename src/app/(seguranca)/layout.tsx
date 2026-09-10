import { redirect } from "next/navigation";
import { getCurrentUser } from "@/auth/session";

export default async function SegurancaLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "SEGURANCA") redirect("/dashboard");

  return <div className="min-h-screen bg-slate-50">{children}</div>;
}
