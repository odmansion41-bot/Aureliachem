import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { attachDatabasePool } from "@vercel/functions";
import * as schema from "./schema";

const rawDatabaseUrl = process.env.DATABASE_URL;
const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";

if (!rawDatabaseUrl && !isBuildPhase) {
  throw new Error("DATABASE_URL is required");
}

function shouldUseSsl(url: string | undefined): boolean {
  if (!url) return false;
  if (process.env.DATABASE_SSL === "false") return false;
  if (process.env.DATABASE_SSL === "true") return true;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    const sslMode = parsed.searchParams.get("sslmode")?.toLowerCase();
    if (sslMode === "disable") return false;
    if (sslMode === "require" || sslMode === "verify-ca" || sslMode === "verify-full") {
      return true;
    }
    if (host === "localhost" || host === "127.0.0.1" || host === "::1") {
      return false;
    }
    return true;
  } catch {
    return /sslmode=require|neon\.tech|supabase\.co|render\.com/i.test(url);
  }
}

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString: rawDatabaseUrl,
    ssl: shouldUseSsl(rawDatabaseUrl) ? { rejectUnauthorized: false } : undefined,
    max: isServerless ? 5 : 10,
    // Short idle timeout on Vercel Fluid Compute so unused clients close cleanly
    idleTimeoutMillis: isServerless ? 5_000 : 30_000,
    // Allow extra time for Neon free-tier compute to wake from scale-to-zero
    connectionTimeoutMillis: 15_000,
    query_timeout: 20_000,
    keepAlive: true,
    keepAliveInitialDelayMillis: 10_000,
  });

// On Vercel Fluid Compute, ensure idle pg clients are released before suspension
if (process.env.VERCEL && !globalForDb.__arenaNextJsPostgresqlPool) {
  attachDatabasePool(pool);
}

// Reuse pool across hot reloads and warm serverless invocations
globalForDb.__arenaNextJsPostgresqlPool = pool;

export const db = drizzle(pool, { schema });
