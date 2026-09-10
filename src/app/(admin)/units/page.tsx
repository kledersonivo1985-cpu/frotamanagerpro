import { getCurrentUser } from "@/auth/session";
import { companyRepository } from "@/repositories/companyRepository";
import { unitRepository } from "@/repositories/unitRepository";
import { createUnitAction } from "../actions";

export default async function UnitsPage() {
  const user = (await getCurrentUser())!;
  const units = await unitRepository.findAll(user.role === "GESTOR" ? user.companyId ?? undefined : undefined);
  const companies = user.role === "ADMIN" ? await companyRepository.findAll() : [];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Unidades</h1>

      <form action={createUnitAction} className="bg-white rounded-xl shadow p-5 mb-6 flex gap-3 flex-wrap items-end">
        {user.role === "ADMIN" && (
          <div>
            <label className="block text-sm font-medium mb-1">Empresa</label>
            <select name="companyId" required className="border rounded-lg px-3 py-2">
              {companies.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        )}
        <div>
          <label className="block text-sm font-medium mb-1">Nome da unidade</label>
          <input name="name" required className="border rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Endereço</label>
          <input name="address" className="border rounded-lg px-3 py-2" />
        </div>
        <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium">
          Adicionar
        </button>
      </form>

      <div className="bg-white rounded-xl shadow divide-y">
        {units.map((u) => (
          <div key={u.id} className="p-4 flex justify-between">
            <div>
              <p className="font-medium">{u.name}</p>
              <p className="text-xs text-slate-500">{u.address}</p>
            </div>
            <span className="text-xs text-slate-400">{(u as any).company?.name}</span>
          </div>
        ))}
        {units.length === 0 && <p className="p-4 text-slate-500 text-sm">Nenhuma unidade cadastrada.</p>}
      </div>
    </div>
  );
}
