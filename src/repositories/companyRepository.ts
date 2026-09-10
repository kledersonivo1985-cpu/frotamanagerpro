import { prisma } from "@/database/client";

export const companyRepository = {
  findAll: () => prisma.company.findMany({ orderBy: { name: "asc" } }),
  findById: (id: string) => prisma.company.findUnique({ where: { id } }),
  create: (data: { name: string; cnpj?: string }) => prisma.company.create({ data }),
};
