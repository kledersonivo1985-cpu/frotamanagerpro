import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const company = await prisma.company.upsert({
    where: { id: "seed-company" },
    update: {},
    create: { id: "seed-company", name: "K Soluções Comerciais" },
  });

  const unit = await prisma.unit.upsert({
    where: { id: "seed-unit" },
    update: {},
    create: { id: "seed-unit", companyId: company.id, name: "Unidade Sede", address: "Teresina - PI" },
  });

  const adminHash = await bcrypt.hash("admin123", 10);
  const gestorHash = await bcrypt.hash("gestor123", 10);
  const segurancaHash = await bcrypt.hash("seguranca123", 10);

  await prisma.user.upsert({
    where: { email: "admin@rondas.com" },
    update: {},
    create: { name: "Administrador", email: "admin@rondas.com", passwordHash: adminHash, role: Role.ADMIN },
  });

  await prisma.user.upsert({
    where: { email: "gestor@rondas.com" },
    update: {},
    create: {
      name: "Gestor Sede",
      email: "gestor@rondas.com",
      passwordHash: gestorHash,
      role: Role.GESTOR,
      companyId: company.id,
      unitId: unit.id,
    },
  });

  await prisma.user.upsert({
    where: { email: "seguranca@rondas.com" },
    update: {},
    create: {
      name: "Vigilante João",
      email: "seguranca@rondas.com",
      passwordHash: segurancaHash,
      role: Role.SEGURANCA,
      companyId: company.id,
      unitId: unit.id,
    },
  });

  const point1 = await prisma.patrolPoint.upsert({
    where: { id: "seed-point-1" },
    update: {},
    create: {
      id: "seed-point-1",
      unitId: unit.id,
      name: "Portaria Principal",
      description: "Entrada principal da unidade",
      latitude: -5.089,
      longitude: -42.8019,
      radiusMeters: 50,
      order: 1,
    },
  });

  const point2 = await prisma.patrolPoint.upsert({
    where: { id: "seed-point-2" },
    update: {},
    create: {
      id: "seed-point-2",
      unitId: unit.id,
      name: "Pátio de Máquinas",
      description: "Área de estacionamento de equipamentos",
      latitude: -5.0895,
      longitude: -42.8025,
      radiusMeters: 60,
      order: 2,
    },
  });

  for (const point of [point1, point2]) {
    const existing = await prisma.qrCode.findFirst({ where: { patrolPointId: point.id, active: true } });
    if (!existing) {
      await prisma.qrCode.create({
        data: { patrolPointId: point.id, token: `seed-token-${point.id}-${Date.now()}` },
      });
    }
  }

  console.log("Seed concluído com sucesso.");
  console.log("Login: admin@rondas.com / admin123");
  console.log("Login: gestor@rondas.com / gestor123");
  console.log("Login: seguranca@rondas.com / seguranca123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
