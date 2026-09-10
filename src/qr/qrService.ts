import crypto from "crypto";
import QRCode from "qrcode";
import { prisma } from "@/database/client";

/** Gera um token opaco e aleatório — o QR nunca carrega dados críticos, só esse token. */
export function generateQrToken(): string {
  return crypto.randomBytes(24).toString("hex");
}

export async function createQrCodeForPoint(patrolPointId: string, createdBy?: string) {
  const token = generateQrToken();
  const qrCode = await prisma.qrCode.create({
    data: { patrolPointId, token, createdBy },
  });
  return qrCode;
}

/** Renderiza o token como imagem PNG (data URL) para exibição/download no admin. */
export async function renderQrCodeImage(token: string): Promise<string> {
  return QRCode.toDataURL(token, { errorCorrectionLevel: "M", margin: 2, width: 300 });
}

export async function findActiveQrByToken(token: string) {
  return prisma.qrCode.findUnique({
    where: { token },
    include: { patrolPoint: { include: { unit: true } } },
  });
}
