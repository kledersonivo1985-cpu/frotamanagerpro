const STYLES: Record<string, string> = {
  VALIDATED: "bg-green-100 text-green-700",
  OUT_OF_RANGE: "bg-orange-100 text-orange-700",
  INVALID_QR: "bg-red-100 text-red-700",
  GPS_UNAVAILABLE: "bg-slate-200 text-slate-700",
  LOW_ACCURACY: "bg-yellow-100 text-yellow-700",
  OUT_OF_SEQUENCE: "bg-purple-100 text-purple-700",
  DUPLICATE: "bg-blue-100 text-blue-700",
  SUSPECTED_FRAUD: "bg-red-200 text-red-800",
};

const LABELS: Record<string, string> = {
  VALIDATED: "Validado",
  OUT_OF_RANGE: "Fora do raio",
  INVALID_QR: "QR inválido",
  GPS_UNAVAILABLE: "GPS indisponível",
  LOW_ACCURACY: "Baixa precisão",
  OUT_OF_SEQUENCE: "Fora de sequência",
  DUPLICATE: "Duplicado",
  SUSPECTED_FRAUD: "Suspeita de fraude",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${STYLES[status] ?? "bg-slate-100 text-slate-600"}`}>
      {LABELS[status] ?? status}
    </span>
  );
}
