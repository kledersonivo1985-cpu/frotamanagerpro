import { Role } from "@prisma/client";

export type SessionUser = {
  id: string;
  role: Role;
  companyId?: string | null;
  unitId?: string | null;
  blocked?: boolean;
};

/**
 * Matriz de permissões (ver docs/rondas/MATRIZ-PERMISSOES.md).
 * ADMIN: acesso total. GESTOR: restrito à própria company/unit. SEGURANCA: só leitura dos próprios dados.
 */
export const can = {
  manageCompanies: (user: SessionUser) => user.role === "ADMIN",
  manageUnits: (user: SessionUser) => user.role === "ADMIN" || user.role === "GESTOR",
  manageGuards: (user: SessionUser) => user.role === "ADMIN" || user.role === "GESTOR",
  managePatrolPoints: (user: SessionUser) => user.role === "ADMIN" || user.role === "GESTOR",
  generateQrCode: (user: SessionUser) => user.role === "ADMIN" || user.role === "GESTOR",
  readAllPatrolRecords: (user: SessionUser) => user.role === "ADMIN" || user.role === "GESTOR",
  readOwnPatrolRecords: (user: SessionUser) => user.role === "SEGURANCA",
  submitPatrolRead: (user: SessionUser) => user.role === "SEGURANCA",
  viewAudit: (user: SessionUser) => user.role === "ADMIN",
};

/** Restringe uma query de escopo (companyId/unitId) conforme o papel do usuário. */
export function scopeFilterFor(user: SessionUser) {
  if (user.role === "ADMIN") return {};
  if (user.role === "GESTOR") return { companyId: user.companyId ?? "__none__" };
  return { guardId: user.id };
}
