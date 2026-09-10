import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/auth/session";
import LogoutButton from "@/components/LogoutButton";

const NAV = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/companies", label: "Empresas", adminOnly: true },
  { href: "/units", label: "Unidades" },
  { href: "/guards", label: "Vigilantes" },
  { href: "/points", label: "Pontos de Ronda" },
  { href: "/historico", label: "Histórico" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role === "SEGURANCA") redirect("/seguranca");

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="bg-slate-900 text-white md:w-56 md:min-h-screen p-4 flex md:flex-col justify-between">
        <div>
          <h1 className="font-bold text-lg mb-6">Sistema de Rondas</h1>
          <nav className="flex md:flex-col gap-1 flex-wrap">
            {NAV.filter((item) => !item.adminOnly || user.role === "ADMIN").map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-lg text-sm hover:bg-slate-700 transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-6 md:mt-0">
          <p className="text-xs text-slate-400 mb-2">Papel: {user.role}</p>
          <LogoutButton />
        </div>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
