import Link from "next/link";
import { getCurrentUser } from "@/auth/session";
import LogoutButton from "@/components/LogoutButton";

export default async function SegurancaHome() {
  const user = (await getCurrentUser())!;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 gap-4">
      <h1 className="text-xl font-bold text-brand-700">MINHA RONDA</h1>
      <p className="text-sm text-slate-500 mb-4">Bem-vindo(a)</p>

      <div className="w-full max-w-xs flex flex-col gap-3">
        <Link
          href="/seguranca/ler-qr"
          className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-lg py-5 rounded-2xl text-center shadow"
        >
          LER QR CODE
        </Link>
        <Link
          href="/seguranca/historico"
          className="bg-white border border-slate-300 font-semibold py-4 rounded-2xl text-center shadow-sm hover:bg-slate-50"
        >
          HISTÓRICO
        </Link>
        <div className="pt-4">
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
