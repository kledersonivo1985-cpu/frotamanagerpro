import { prisma } from "@/database/client";

export const unitRepository = {
  findAll: (companyId?: string) =>
    prisma.unit.findMany({ where: companyId ? { companyId } : undefined, include: { company: true }, orderBy: { name: "asc" } }),
  findById: (id: string) => prisma.unit.findUnique({ where: { id } }),
  create: (data: { companyId: string; name: string; address?: string }) => prisma.unit.create({ data }),
};
