import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

function firstRuntimePostgresUrl(): string | undefined {
  const keys = [
    "DATABASE_URL",
    "DATABASE_URL_UNPOOLED",
    "POSTGRES_PRISMA_URL",
    "POSTGRES_URL",
  ] as const;
  for (const key of keys) {
    const raw = process.env[key]?.trim();
    if (
      raw &&
      (raw.startsWith("postgres://") || raw.startsWith("postgresql://"))
    ) {
      return raw;
    }
  }
}

/** Pooled URL for serverless: standard Neon / Vercel Postgres env names. Ignores SQLite `file:` URLs. */
function requireDatabaseUrl(): string {
  const url = firstRuntimePostgresUrl();
  if (!url) {
    throw new Error(
      "Missing Postgres connection string. Set DATABASE_URL (or POSTGRES_PRISMA_URL / POSTGRES_URL) in Vercel Project → Environment Variables.",
    );
  }
  return url;
}

/**
 * Deferred Prisma singleton so importing this module works during Next.js build
 * (no DATABASE_URL required until the database is accessed).
 */
export function getPrisma(): PrismaClient {
  const cached = globalForPrisma.prisma;
  if (cached) return cached;
  const client = new PrismaClient({
    adapter: new PrismaPg({ connectionString: requireDatabaseUrl() }),
    log: ["error", "warn"],
  });
  globalForPrisma.prisma = client;
  return client;
}
