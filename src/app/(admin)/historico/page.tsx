import { getCurrentUser } from "@/auth/session";
import { patrolRecordRepository } from "@/repositories/patrolRecordRepository";
import StatusBadge from "@/components/StatusBadge";

export default async function HistoricoPage() {
  const user = (await getCurrentUser())!;
  const where = user.role === "ADMIN" ? {} : { companyId: user.companyId ?? "__none__" };
  const records = await patrolRecordRepository.findMany(where);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Histórico de Rondas</h1>
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left">
            <tr>
              <th className="p-3">Data/Hora</th>
              <th className="p-3">Vigilante</th>
              <th className="p-3">Ponto</th>
              <th className="p-3">Distância</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="p-3 whitespace-nowrap">{new Date(r.createdAt).toLocaleString("pt-BR")}</td>
                <td className="p-3">{(r as any).guard?.name}</td>
                <td className="p-3">{(r as any).patrolPoint?.name}</td>
                <td className="p-3">{Math.round(r.distanceMeters)}m</td>
                <td className="p-3"><StatusBadge status={r.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {records.length === 0 && <p className="p-4 text-slate-500 text-sm">Nenhum registro encontrado.</p>}
      </div>
    </div>
  );
}
