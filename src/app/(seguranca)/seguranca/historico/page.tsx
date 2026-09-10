import Link from "next/link";
import { getCurrentUser } from "@/auth/session";
import { patrolRecordRepository } from "@/repositories/patrolRecordRepository";
import StatusBadge from "@/components/StatusBadge";

export default async function SegurancaHistoricoPage() {
  const user = (await getCurrentUser())!;
  const records = await patrolRecordRepository.findMany({ guardId: user.id });

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link href="/seguranca" className="text-sm text-brand-700">&larr; Voltar</Link>
      <h1 className="text-xl font-bold mt-2 mb-4">Meu Histórico de Rondas</h1>
      <div className="space-y-2">
        {records.map((r) => (
          <div key={r.id} className="bg-white rounded-xl shadow p-4 flex justify-between items-center">
            <div>
              <p className="font-medium text-sm">{(r as any).patrolPoint?.name}</p>
              <p className="text-xs text-slate-500">{new Date(r.createdAt).toLocaleString("pt-BR")}</p>
            </div>
            <StatusBadge status={r.status} />
          </div>
        ))}
        {records.length === 0 && <p className="text-slate-500 text-sm">Nenhuma ronda registrada ainda.</p>}
      </div>
    </div>
  );
}
