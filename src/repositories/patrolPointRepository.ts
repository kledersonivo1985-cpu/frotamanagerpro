import { prisma } from "@/database/client";

export const patrolPointRepository = {
  findAll: (unitId?: string) =>
    prisma.patrolPoint.findMany({
      where: unitId ? { unitId } : undefined,
      include: { unit: true, qrCodes: { where: { active: true }, take: 1 } },
      orderBy: [{ unitId: "asc" }, { order: "asc" }],
    }),
  findById: (id: string) => prisma.patrolPoint.findUnique({ where: { id }, include: { unit: true, qrCodes: true } }),
  create: (data: {
    unitId: string;
    name: string;
    description?: string;
    latitude: number;
    longitude: number;
    radiusMeters: number;
    order?: number;
    requirePhoto?: boolean;
    createdBy?: string;
  }) => prisma.patrolPoint.create({ data }),
};
