"use server";

import { revalidatePath } from "next/cache";
import { Role } from "@prisma/client";
import { prisma } from "@/database/client";
import { getCurrentUser } from "@/auth/session";
import { can } from "@/permissions/permissions";
import { hashPassword } from "@/services/authService";
import { logAudit } from "@/audit/auditService";
import { createQrCodeForPoint } from "@/qr/qrService";

async function requireUser() {
  const user = await getCurrentUser();
  if (!user) throw new Error("Não autenticado.");
  return user;
}

export async function createCompanyAction(formData: FormData) {
  const user = await requireUser();
  if (!can.manageCompanies(user)) throw new Error("Sem permissão.");
  const name = String(formData.get("name") || "").trim();
  if (!name) throw new Error("Nome é obrigatório.");
  const company = await prisma.company.create({ data: { name } });
  await logAudit({ userId: user.id, action: "CREATE_COMPANY", newData: company });
  revalidatePath("/companies");
}

export async function createUnitAction(formData: FormData) {
  const user = await requireUser();
  if (!can.manageUnits(user)) throw new Error("Sem permissão.");
  const name = String(formData.get("name") || "").trim();
  const address = String(formData.get("address") || "").trim();
  const companyId = user.role === "ADMIN" ? String(formData.get("companyId")) : user.companyId!;
  if (!name || !companyId) throw new Error("Dados incompletos.");
  const unit = await prisma.unit.create({ data: { name, address, companyId } });
  await logAudit({ userId: user.id, action: "CREATE_UNIT", newData: unit });
  revalidatePath("/units");
}

export async function createGuardAction(formData: FormData) {
  const user = await requireUser();
  if (!can.manageGuards(user)) throw new Error("Sem permissão.");
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const unitId = String(formData.get("unitId") || "");
  if (!name || !email || !password || !unitId) throw new Error("Dados incompletos.");

  const unit = await prisma.unit.findUnique({ where: { id: unitId } });
  if (!unit) throw new Error("Unidade inválida.");
  if (user.role === "GESTOR" && unit.companyId !== user.companyId) throw new Error("Sem permissão para essa unidade.");

  const passwordHash = await hashPassword(password);
  const guard = await prisma.user.create({
    data: { name, email, passwordHash, role: Role.SEGURANCA, unitId, companyId: unit.companyId },
  });
  await logAudit({ userId: user.id, action: "CREATE_GUARD", newData: { id: guard.id, email: guard.email } });
  revalidatePath("/guards");
}

export async function toggleGuardBlockAction(formData: FormData) {
  const user = await requireUser();
  if (!can.manageGuards(user)) throw new Error("Sem permissão.");
  const id = String(formData.get("id"));
  const blocked = String(formData.get("blocked")) === "true";
  const previous = await prisma.user.findUnique({ where: { id } });
  const updated = await prisma.user.update({ where: { id }, data: { blocked } });
  await logAudit({ userId: user.id, action: "TOGGLE_GUARD_BLOCK", previousData: { blocked: previous?.blocked }, newData: { blocked: updated.blocked } });
  revalidatePath("/guards");
}

export async function createPatrolPointAction(formData: FormData) {
  const user = await requireUser();
  if (!can.managePatrolPoints(user)) throw new Error("Sem permissão.");
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const unitId = String(formData.get("unitId") || "");
  const latitude = Number(formData.get("latitude"));
  const longitude = Number(formData.get("longitude"));
  const radiusMeters = Number(formData.get("radiusMeters") || 50);
  const requirePhoto = formData.get("requirePhoto") === "on";

  if (!name || !unitId || !Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error("Dados incompletos ou coordenadas inválidas.");
  }

  const unit = await prisma.unit.findUnique({ where: { id: unitId } });
  if (!unit) throw new Error("Unidade inválida.");
  if (user.role === "GESTOR" && unit.companyId !== user.companyId) throw new Error("Sem permissão para essa unidade.");

  const point = await prisma.patrolPoint.create({
    data: { name, description, unitId, latitude, longitude, radiusMeters, requirePhoto, createdBy: user.id },
  });

  const qr = await createQrCodeForPoint(point.id, user.id);

  await logAudit({ userId: user.id, action: "CREATE_PATROL_POINT", newData: { point, qrToken: qr.token } });
  revalidatePath("/points");
}

export async function generateNewQrAction(formData: FormData) {
  const user = await requireUser();
  if (!can.generateQrCode(user)) throw new Error("Sem permissão.");
  const patrolPointId = String(formData.get("patrolPointId"));

  await prisma.qrCode.updateMany({ where: { patrolPointId, active: true }, data: { active: false } });
  const qr = await createQrCodeForPoint(patrolPointId, user.id);
  await logAudit({ userId: user.id, action: "REGENERATE_QR", newData: { patrolPointId, newToken: qr.token } });
  revalidatePath("/points");
}
