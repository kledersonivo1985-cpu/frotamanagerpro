import { prisma } from "@/database/client";

export async function logAudit(params: {
  userId?: string | null;
  action: string;
  ipAddress?: string | null;
  previousData?: unknown;
  newData?: unknown;
}) {
  await prisma.auditLog.create({
    data: {
      userId: params.userId ?? undefined,
      action: params.action,
      ipAddress: params.ipAddress ?? undefined,
      previousData: params.previousData as any,
      newData: params.newData as any,
    },
  });
}
