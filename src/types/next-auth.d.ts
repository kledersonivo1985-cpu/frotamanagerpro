import { Role } from "@prisma/client";
import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      role: Role;
      companyId?: string | null;
      unitId?: string | null;
      blocked?: boolean;
    };
  }
}
