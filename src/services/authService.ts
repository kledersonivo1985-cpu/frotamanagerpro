import bcrypt from "bcryptjs";
import { prisma } from "@/database/client";
import { logAudit } from "@/audit/auditService";

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function authenticateUser(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.active || user.blocked) return null;

  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) return null;

  return user;
}

export async function recordLogin(userId: string, ip?: string | null) {
  await logAudit({ userId, action: "LOGIN", ipAddress: ip });
}

export async function recordLogout(userId: string, ip?: string | null) {
  await logAudit({ userId, action: "LOGOUT", ipAddress: ip });
}
