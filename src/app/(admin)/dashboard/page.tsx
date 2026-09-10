import { prisma } from "@/database/client";
import { getCurrentUser } from "@/auth/session";
import { scopeFilterFor } from "@/permissions/permissions";

export default async function DashboardPage() {
  const user = (await getCurrentUser())!;
  const scope = scopeFilterFor(user);

  const companyScope = user.role === "ADMIN" ? {} : { companyId: user.companyId ?? "__none__" };
  const unitScope = user.role === "ADMIN" ? {} : { unit: { companyId: user.companyId ?? "__none__" } };

  const [companies, units, guards, points, records, validated] = await Promise.all([
    user.role === "ADMIN" ? prisma.company.count() : Promise.resolve(user.companyId ? 1 : 0),
    prisma.unit.count({ where: companyScope }),
    prisma.user.count({ where: { role: "SEGURANCA", ...companyScope } }),
    prisma.patrolPoint.count({ where: unitScope }),
    prisma.patrolRecord.count({ where: user.role === "ADMIN" ? {} : (scope as any) }),
    prisma.patrolRecord.count({ where: { status: "VALIDATED", ...(user.role === "ADMIN" ? {} : (scope as any)) } }),
  ]);

  const cards = [
    { label: "Empresas", value: companies, show: user.role === "ADMIN" },
    { label: "Unidades", value: units, show: true },
    { label: "Vigilantes", value: guards, show: true },
    { label: "Pontos de Ronda", value: points, show: true },
    { label: "Rondas Registradas", value: records, show: true },
    { label: "Rondas Validadas", value: validated, show: true },
  ].filter((c) => c.show);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-xl shadow p-5">
            <p className="text-sm text-slate-500">{c.label}</p>
            <p className="text-3xl font-bold text-brand-700">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
