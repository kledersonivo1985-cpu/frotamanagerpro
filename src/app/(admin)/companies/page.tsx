import { redirect } from "next/navigation";
import { getCurrentUser } from "@/auth/session";
import { can } from "@/permissions/permissions";
import { companyRepository } from "@/repositories/companyRepository";
import { createCompanyAction } from "../actions";

export default async function CompaniesPage() {
  const user = (await getCurrentUser())!;
  if (!can.manageCompanies(user)) redirect("/dashboard");

  const companies = await companyRepository.findAll();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Empresas</h1>

      <form action={createCompanyAction} className="bg-white rounded-xl shadow p-5 mb-6 flex gap-3 flex-wrap items-end">
        <div>
          <label className="block text-sm font-medium mb-1">Nome da empresa</label>
          <input name="name" required className="border rounded-lg px-3 py-2" />
        </div>
        <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium">
          Adicionar
        </button>
      </form>

      <div className="bg-white rounded-xl shadow divide-y">
        {companies.map((c) => (
          <div key={c.id} className="p-4 flex justify-between">
            <span className="font-medium">{c.name}</span>
            <span className="text-xs text-slate-400">{c.id}</span>
          </div>
        ))}
        {companies.length === 0 && <p className="p-4 text-slate-500 text-sm">Nenhuma empresa cadastrada.</p>}
      </div>
    </div>
  );
}
