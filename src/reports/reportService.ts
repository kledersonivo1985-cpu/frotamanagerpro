import { prisma } from "@/database/client";

/**
 * Stub de relatórios avançados (roadmap). Estrutura pronta para evoluir para
 * exportação em PDF/Excel, filtros por período/unidade, taxa de conformidade etc.
 * Ver docs/rondas/ROADMAP.md.
 */
export async function getPatrolSummary(where: { companyId?: string; unitId?: string }) {
  const grouped = await prisma.patrolRecord.groupBy({
    by: ["status"],
    where,
    _count: true,
  });
  return grouped;
}
