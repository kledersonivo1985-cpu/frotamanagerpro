import { getCurrentUser } from "@/auth/session";
import { unitRepository } from "@/repositories/unitRepository";
import { userRepository } from "@/repositories/userRepository";
import { createGuardAction, toggleGuardBlockAction } from "../actions";
import { Role } from "@prisma/client";

export default async function GuardsPage() {
  const user = (await getCurrentUser())!;
  const guards = await userRepository.findAll({
    role: Role.SEGURANCA,
    companyId: user.role === "GESTOR" ? user.companyId ?? undefined : undefined,
  });
  const units = await unitRepository.findAll(user.role === "GESTOR" ? user.companyId ?? undefined : undefined);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Vigilantes</h1>

      <form action={createGuardAction} className="bg-white rounded-xl shadow p-5 mb-6 flex gap-3 flex-wrap items-end">
        <div>
          <label className="block text-sm font-medium mb-1">Nome</label>
          <input name="name" required className="border rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">E-mail</label>
          <input name="email" type="email" required className="border rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Senha</label>
          <input name="password" type="password" required minLength={6} className="border rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Unidade</label>
          <select name="unitId" required className="border rounded-lg px-3 py-2">
            {units.map((u) => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
        </div>
        <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium">
          Adicionar
        </button>
      </form>

      <div className="bg-white rounded-xl shadow divide-y">
        {guards.map((g) => (
          <div key={g.id} className="p-4 flex justify-between items-center">
            <div>
              <p className="font-medium">{g.name} {g.blocked && <span className="text-red-600 text-xs">(bloqueado)</span>}</p>
              <p className="text-xs text-slate-500">{g.email} · {(g as any).unit?.name}</p>
            </div>
            <form action={toggleGuardBlockAction}>
              <input type="hidden" name="id" value={g.id} />
              <input type="hidden" name="blocked" value={(!g.blocked).toString()} />
              <button className="text-xs px-3 py-1.5 rounded-lg border hover:bg-slate-50">
                {g.blocked ? "Desbloquear" : "Bloquear"}
              </button>
            </form>
          </div>
        ))}
        {guards.length === 0 && <p className="p-4 text-slate-500 text-sm">Nenhum vigilante cadastrado.</p>}
      </div>
    </div>
  );
}
