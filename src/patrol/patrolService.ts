import { PatrolStatus } from "@prisma/client";
import { prisma } from "@/database/client";
import {
  haversineDistanceMeters,
  hasValidCoordinates,
  MAX_ACCEPTABLE_ACCURACY_METERS,
} from "@/geolocation/haversine";
import { findActiveQrByToken } from "@/qr/qrService";
import { logAudit } from "@/audit/auditService";
import type { SessionUser } from "@/permissions/permissions";

const DUPLICATE_WINDOW_SECONDS = 60;

export type SubmitPatrolInput = {
  token: string;
  lat: number;
  lng: number;
  accuracy?: number | null;
  device?: string | null;
  userAgent?: string | null;
  ip?: string | null;
};

export type SubmitPatrolResult = {
  status: PatrolStatus;
  message: string;
  distanceMeters?: number;
  missingMeters?: number;
  recordId: string;
};

/**
 * Fluxo único de validação de ronda. Toda leitura de QR passa por aqui.
 * Nunca confia em dados calculados no frontend — distância é sempre recalculada aqui.
 */
export async function submitPatrolRead(
  guard: SessionUser,
  input: SubmitPatrolInput
): Promise<SubmitPatrolResult> {
  if (guard.blocked) {
    throw new Error("Usuário bloqueado não pode registrar rondas.");
  }

  const qrCode = await findActiveQrByToken(input.token);

  // QR inexistente ou inativo
  if (!qrCode || !qrCode.active || !qrCode.patrolPoint.active) {
    const record = await createRecordSafely({
      guard,
      patrolPointId: qrCode?.patrolPointId,
      unitId: qrCode?.patrolPoint.unitId,
      companyId: qrCode?.patrolPoint.unit.companyId,
      qrCodeToken: input.token,
      capturedLat: input.lat,
      capturedLng: input.lng,
      pointLat: qrCode?.patrolPoint.latitude ?? 0,
      pointLng: qrCode?.patrolPoint.longitude ?? 0,
      distanceMeters: 0,
      gpsAccuracy: input.accuracy,
      device: input.device,
      userAgent: input.userAgent,
      ip: input.ip,
      status: PatrolStatus.INVALID_QR,
    });
    return { status: PatrolStatus.INVALID_QR, message: "QR Code inválido ou inativo.", recordId: record.id };
  }

  const point = qrCode.patrolPoint;

  // QR pertence à unidade do usuário (GESTOR/SEGURANCA restritos à própria unidade quando definida)
  if (guard.unitId && guard.role === "SEGURANCA" && point.unitId !== guard.unitId) {
    const record = await createRecordSafely({
      guard,
      patrolPointId: point.id,
      unitId: point.unitId,
      companyId: point.unit.companyId,
      qrCodeToken: input.token,
      capturedLat: input.lat,
      capturedLng: input.lng,
      pointLat: point.latitude,
      pointLng: point.longitude,
      distanceMeters: 0,
      gpsAccuracy: input.accuracy,
      device: input.device,
      userAgent: input.userAgent,
      ip: input.ip,
      status: PatrolStatus.INVALID_QR,
    });
    return { status: PatrolStatus.INVALID_QR, message: "QR Code não pertence à sua unidade.", recordId: record.id };
  }

  // GPS indisponível / coordenadas inválidas
  if (!hasValidCoordinates(input.lat, input.lng)) {
    const record = await createRecordSafely({
      guard,
      patrolPointId: point.id,
      unitId: point.unitId,
      companyId: point.unit.companyId,
      qrCodeToken: input.token,
      capturedLat: input.lat,
      capturedLng: input.lng,
      pointLat: point.latitude,
      pointLng: point.longitude,
      distanceMeters: 0,
      gpsAccuracy: input.accuracy,
      device: input.device,
      userAgent: input.userAgent,
      ip: input.ip,
      status: PatrolStatus.GPS_UNAVAILABLE,
    });
    return { status: PatrolStatus.GPS_UNAVAILABLE, message: "Localização GPS indisponível.", recordId: record.id };
  }

  const distanceMeters = haversineDistanceMeters(input.lat, input.lng, point.latitude, point.longitude);

  // Duplicidade: mesmo guarda + mesmo ponto em menos de X segundos
  const since = new Date(Date.now() - DUPLICATE_WINDOW_SECONDS * 1000);
  const recent = await prisma.patrolRecord.findFirst({
    where: { guardId: guard.id, patrolPointId: point.id, createdAt: { gte: since } },
    orderBy: { createdAt: "desc" },
  });
  if (recent) {
    const record = await createRecordSafely({
      guard,
      patrolPointId: point.id,
      unitId: point.unitId,
      companyId: point.unit.companyId,
      qrCodeToken: input.token,
      capturedLat: input.lat,
      capturedLng: input.lng,
      pointLat: point.latitude,
      pointLng: point.longitude,
      distanceMeters,
      gpsAccuracy: input.accuracy,
      device: input.device,
      userAgent: input.userAgent,
      ip: input.ip,
      status: PatrolStatus.DUPLICATE,
    });
    return {
      status: PatrolStatus.DUPLICATE,
      message: `Leitura duplicada. Aguarde ${DUPLICATE_WINDOW_SECONDS}s entre leituras do mesmo ponto.`,
      recordId: record.id,
    };
  }

  // Acurácia de GPS ruim: registra tentativa mas não valida
  if (input.accuracy != null && input.accuracy > MAX_ACCEPTABLE_ACCURACY_METERS) {
    const record = await createRecordSafely({
      guard,
      patrolPointId: point.id,
      unitId: point.unitId,
      companyId: point.unit.companyId,
      qrCodeToken: input.token,
      capturedLat: input.lat,
      capturedLng: input.lng,
      pointLat: point.latitude,
      pointLng: point.longitude,
      distanceMeters,
      gpsAccuracy: input.accuracy,
      device: input.device,
      userAgent: input.userAgent,
      ip: input.ip,
      status: PatrolStatus.LOW_ACCURACY,
    });
    return {
      status: PatrolStatus.LOW_ACCURACY,
      message: "Precisão do GPS muito baixa. Tente novamente em local aberto.",
      distanceMeters,
      recordId: record.id,
    };
  }

  // Fora do raio permitido
  if (distanceMeters > point.radiusMeters) {
    const record = await createRecordSafely({
      guard,
      patrolPointId: point.id,
      unitId: point.unitId,
      companyId: point.unit.companyId,
      qrCodeToken: input.token,
      capturedLat: input.lat,
      capturedLng: input.lng,
      pointLat: point.latitude,
      pointLng: point.longitude,
      distanceMeters,
      gpsAccuracy: input.accuracy,
      device: input.device,
      userAgent: input.userAgent,
      ip: input.ip,
      status: PatrolStatus.OUT_OF_RANGE,
    });
    const missingMeters = Math.round(distanceMeters - point.radiusMeters);
    return {
      status: PatrolStatus.OUT_OF_RANGE,
      message: `Fora da área do ponto. Faltam ${missingMeters}m para entrar no raio.`,
      distanceMeters,
      missingMeters,
      recordId: record.id,
    };
  }

  // Válido
  const record = await createRecordSafely({
    guard,
    patrolPointId: point.id,
    unitId: point.unitId,
    companyId: point.unit.companyId,
    qrCodeToken: input.token,
    capturedLat: input.lat,
    capturedLng: input.lng,
    pointLat: point.latitude,
    pointLng: point.longitude,
    distanceMeters,
    gpsAccuracy: input.accuracy,
    device: input.device,
    userAgent: input.userAgent,
    ip: input.ip,
    status: PatrolStatus.VALIDATED,
  });

  return { status: PatrolStatus.VALIDATED, message: "Localização validada com sucesso.", distanceMeters, recordId: record.id };
}

async function createRecordSafely(params: {
  guard: SessionUser;
  patrolPointId?: string;
  unitId?: string;
  companyId?: string;
  qrCodeToken: string;
  capturedLat: number;
  capturedLng: number;
  pointLat: number;
  pointLng: number;
  distanceMeters: number;
  gpsAccuracy?: number | null;
  device?: string | null;
  userAgent?: string | null;
  ip?: string | null;
  status: PatrolStatus;
}) {
  // Toda tentativa (válida ou inválida) grava um PatrolRecord — log de auditoria de rondas.
  if (!params.patrolPointId || !params.unitId || !params.companyId) {
    // QR totalmente inválido: não há ponto/unidade/empresa para vincular; registra em audit log genérico.
    await logAudit({
      userId: params.guard.id,
      action: `PATROL_ATTEMPT_${params.status}`,
      newData: { token: params.qrCodeToken, lat: params.capturedLat, lng: params.capturedLng },
    });
    return prisma.patrolRecord.create({
      data: {
        companyId: params.guard.companyId ?? "unknown",
        unitId: params.guard.unitId ?? "unknown",
        guardId: params.guard.id,
        patrolPointId: params.patrolPointId ?? "unknown",
        qrCodeToken: params.qrCodeToken,
        capturedLat: params.capturedLat,
        capturedLng: params.capturedLng,
        pointLat: params.pointLat,
        pointLng: params.pointLng,
        distanceMeters: params.distanceMeters,
        gpsAccuracy: params.gpsAccuracy ?? undefined,
        device: params.device ?? undefined,
        userAgent: params.userAgent ?? undefined,
        ip: params.ip ?? undefined,
        status: params.status,
      },
    }).catch(async () => {
      // fallback: se FK falhar por não existir ponto/unidade, ainda assim registramos em audit log (já feito acima)
      return { id: "audit-only" } as any;
    });
  }

  return prisma.patrolRecord.create({
    data: {
      companyId: params.companyId,
      unitId: params.unitId,
      guardId: params.guard.id,
      patrolPointId: params.patrolPointId,
      qrCodeToken: params.qrCodeToken,
      capturedLat: params.capturedLat,
      capturedLng: params.capturedLng,
      pointLat: params.pointLat,
      pointLng: params.pointLng,
      distanceMeters: params.distanceMeters,
      gpsAccuracy: params.gpsAccuracy ?? undefined,
      device: params.device ?? undefined,
      userAgent: params.userAgent ?? undefined,
      ip: params.ip ?? undefined,
      status: params.status,
    },
  });
}
