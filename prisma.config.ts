// CLI (migrate, Studio, etc.) reads the datasource URL here — not from schema.prisma.
// Neon+Vercel may expose DATABASE_URL, DATABASE_URL_UNPOOLED, POSTGRES_* — see .env.example.
import "dotenv/config";
import { defineConfig } from "prisma/config";

/** Only for `prisma generate` when no env is set; never used for migrate. */
const GENERATE_ONLY_PLACEHOLDER =
  "postgresql://_prisma_config_placeholder:_prisma@127.0.0.1:5432/_generate_only";

/** True when this Prisma CLI process will connect to the database. */
function prismaCliTouchesDatabase(): boolean {
  const argv = process.argv;
  if (argv.includes("migrate")) return true;
  if (argv.includes("studio")) return true;
  const dbIdx = argv.indexOf("db");
  if (
    dbIdx !== -1 &&
    ["push", "pull", "seed", "execute"].includes(argv[dbIdx + 1] ?? "")
  )
    return true;
  return false;
}

/** Prisma Postgres only; skips legacy `DATABASE_URL=file:…` SQLite left in `.env`. */
function firstPostgresConnectionString(): string | undefined {
  const keys = [
    "DIRECT_URL",
    "DATABASE_URL_UNPOOLED",
    "DATABASE_URL",
    "POSTGRES_URL",
    "POSTGRES_PRISMA_URL",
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

/**
 * Prefer direct/unpooled for migrations, then any string the Vercel/Neon integration provides.
 */
function migrationDatabaseUrl(): string {
  const url = firstPostgresConnectionString();
  if (url) return url;

  if (prismaCliTouchesDatabase()) {
    throw new Error(
      "[Prisma] No Postgres URL for migrate/build. In Vercel: Project → Settings → Environment Variables, add DATABASE_URL (or Neon’s DATABASE_URL_UNPOOLED) for Production/Preview — enable for Build environment. Neon: attach Postgres via Storage/Integrations, then redeploy. See .env.example.",
    );
  }

  return GENERATE_ONLY_PLACEHOLDER;
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "npx tsx prisma/seed.ts",
  },
  datasource: {
    url: migrationDatabaseUrl(),
  },
});
