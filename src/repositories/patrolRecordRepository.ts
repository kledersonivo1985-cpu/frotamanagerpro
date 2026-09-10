import { prisma } from "@/database/client";
import { PatrolStatus } from "@prisma/client";

export const patrolRecordRepository = {
  findMany: (where: { guardId?: string; companyId?: string; unitId?: string; status?: PatrolStatus }) =>
    prisma.patrolRecord.findMany({
      where,
      include: { guard: true, patrolPoint: true, unit: true },
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
  countByStatus: (where: { companyId?: string; unitId?: string }) =>
    prisma.patrolRecord.groupBy({ by: ["status"], where, _count: true }),
};
