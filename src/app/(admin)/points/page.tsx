import { getCurrentUser } from "@/auth/session";
import { unitRepository } from "@/repositories/unitRepository";
import { patrolPointRepository } from "@/repositories/patrolPointRepository";
import { renderQrCodeImage } from "@/qr/qrService";
import PointForm from "./PointForm";
import { generateNewQrAction } from "../actions";

export default async function PointsPage() {
  const user = (await getCurrentUser())!;
  const units = await unitRepository.findAll(user.role === "GESTOR" ? user.companyId ?? undefined : undefined);
  const unitIds = units.map((u) => u.id);
  const points = (await patrolPointRepository.findAll()).filter((p) => unitIds.includes(p.unitId));

  const pointsWithQr = await Promise.all(
    points.map(async (p) => {
      const token = p.qrCodes[0]?.token;
      const qrImage = token ? await renderQrCodeImage(token) : null;
      return { ...p, qrImage, token };
    })
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Pontos de Ronda</h1>

      <PointForm units={units.map((u) => ({ id: u.id, name: u.name }))} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pointsWithQr.map((p) => (
          <div key={p.id} className="bg-white rounded-xl shadow p-4 flex flex-col items-center text-center">
            <p className="font-semibold">{p.name}</p>
            <p className="text-xs text-slate-500 mb-2">{(p as any).unit?.name} · raio {p.radiusMeters}m</p>
            {p.qrImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.qrImage} alt={`QR Code ${p.name}`} className="w-40 h-40" />
            ) : (
              <p className="text-xs text-slate-400">Sem QR ativo</p>
            )}
            <div className="flex gap-2 mt-3">
              {p.qrImage && (
                <a href={p.qrImage} download={`qr-${p.name}.png`} className="text-xs border rounded-lg px-3 py-1.5 hover:bg-slate-50">
                  Baixar QR
                </a>
              )}
              <form action={generateNewQrAction}>
                <input type="hidden" name="patrolPointId" value={p.id} />
                <button className="text-xs border rounded-lg px-3 py-1.5 hover:bg-slate-50">Gerar novo QR</button>
              </form>
            </div>
          </div>
        ))}
        {pointsWithQr.length === 0 && <p className="text-slate-500 text-sm">Nenhum ponto cadastrado.</p>}
      </div>
    </div>
  );
}
