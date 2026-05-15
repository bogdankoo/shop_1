import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

/**
 * Увеличивайте при изменении prisma/schema.prisma (новые поля, модели), иначе в dev
 * в globalThis остаётся старый PrismaClient без новых делегатов/полей — Prisma кидает
 * «Unknown field phone» даже после `prisma generate`.
 */
const PRISMA_SINGLETON_EPOCH = 6;

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  prismaSchemaEpoch?: number;
};

function resetPrismaIfSchemaEpochMismatch() {
  if (globalForPrisma.prismaSchemaEpoch === PRISMA_SINGLETON_EPOCH) return;
  void globalForPrisma.prisma?.$disconnect().catch(() => {});
  globalForPrisma.prisma = undefined;
  globalForPrisma.prismaSchemaEpoch = PRISMA_SINGLETON_EPOCH;
}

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
 * В режиме dev Next.js долго держит `globalForPrisma.prisma` между HMR.
 * Если схема поменялась (например, добавлена модель `Order`), старый инстанс
 * может не иметь делегата `order` → `undefined` и 500 на страницах заказов.
 */
function discardStalePrismaSingleton(client: PrismaClient | undefined) {
  if (!client) return;
  type WithOrderDelegates = PrismaClient & {
    order?: { findMany?: unknown };
    orderLine?: { findMany?: unknown };
  };
  const c = client as WithOrderDelegates;
  const ok =
    typeof c.order?.findMany === "function" &&
    typeof c.orderLine?.findMany === "function";
  if (ok) return;
  void client.$disconnect();
  globalForPrisma.prisma = undefined;
}

/**
 * Deferred Prisma singleton so importing this module works during Next.js build
 * (no DATABASE_URL required until the database is accessed).
 */
export function getPrisma(): PrismaClient {
  resetPrismaIfSchemaEpochMismatch();
  discardStalePrismaSingleton(globalForPrisma.prisma);
  const cached = globalForPrisma.prisma;
  if (cached) return cached;
  const client = new PrismaClient({
    adapter: new PrismaPg({ connectionString: requireDatabaseUrl() }),
    log: ["error", "warn"],
  });
  globalForPrisma.prisma = client;
  return client;
}
