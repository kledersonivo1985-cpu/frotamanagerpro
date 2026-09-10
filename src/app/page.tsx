import { redirect } from "next/navigation";
import { getCurrentUser } from "@/auth/session";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role === "SEGURANCA") redirect("/seguranca");
  redirect("/dashboard");
}
