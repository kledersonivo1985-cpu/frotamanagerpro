import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/auth/session";
import { can } from "@/permissions/permissions";
import { submitPatrolRead } from "@/patrol/patrolService";

const schema = z.object({
  token: z.string().min(1),
  lat: z.number(),
  lng: z.number(),
  accuracy: z.number().nullable().optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  if (!can.submitPatrolRead(user)) return NextResponse.json({ error: "Sem permissão." }, { status: 403 });

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  }

  try {
    const result = await submitPatrolRead(user, {
      token: parsed.data.token,
      lat: parsed.data.lat,
      lng: parsed.data.lng,
      accuracy: parsed.data.accuracy ?? null,
      device: req.headers.get("sec-ch-ua-platform") ?? undefined,
      userAgent: req.headers.get("user-agent") ?? undefined,
      ip: req.headers.get("x-forwarded-for") ?? undefined,
    });
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ error: err.message ?? "Erro ao processar ronda." }, { status: 400 });
  }
}
