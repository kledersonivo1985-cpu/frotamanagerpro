import { getServerSession } from "next-auth";
import { authOptions } from "@/auth/authOptions";
import type { SessionUser } from "@/permissions/permissions";

/** Helper para obter o usuário autenticado em Server Components / Route Handlers. */
export async function getCurrentUser(): Promise<SessionUser | null> {
  const session = await getServerSession(authOptions);
  if (!session?.user) return null;
  const u = session.user as any;
  return {
    id: u.id,
    role: u.role,
    companyId: u.companyId,
    unitId: u.unitId,
    blocked: u.blocked,
  };
}

export async function getFullSession() {
  return getServerSession(authOptions);
}
