import { prisma } from "@/database/client";
import { Role } from "@prisma/client";

export const userRepository = {
  findAll: (where?: { companyId?: string; role?: Role }) =>
    prisma.user.findMany({ where, orderBy: { name: "asc" }, include: { company: true, unit: true } }),
  findById: (id: string) => prisma.user.findUnique({ where: { id } }),
  findByEmail: (email: string) => prisma.user.findUnique({ where: { email } }),
  create: (data: {
    name: string;
    email: string;
    passwordHash: string;
    role: Role;
    companyId?: string;
    unitId?: string;
  }) => prisma.user.create({ data }),
  setBlocked: (id: string, blocked: boolean) => prisma.user.update({ where: { id }, data: { blocked } }),
};
