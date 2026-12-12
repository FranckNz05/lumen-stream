import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "@/generated/prisma/client";

// Prisma 7 passe obligatoirement par un driver adapter.
function createClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL manquant. Copiez .env.example en .env.");
  }
  const pool = new Pool({ connectionString, max: 10, idleTimeoutMillis: 30_000 });
  // Sans cet ecouteur, une connexion inactive coupee par le reseau fait tomber le processus.
  pool.on("error", (error) => console.error("Connexion PostgreSQL perdue :", error.message));
  return new PrismaClient({
    adapter: new PrismaPg(pool),
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Client cree au premier usage : `next build` charge les routes sans base de donnees.
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, property) {
    globalForPrisma.prisma ??= createClient();
    const client = globalForPrisma.prisma;
    const value = Reflect.get(client, property, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
