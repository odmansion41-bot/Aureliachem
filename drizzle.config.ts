import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// Prefer the direct (non-pooled) Neon connection string for schema migrations/push,
// falling back to DATABASE_URL (and local Postgres when unset).
const migrationUrl =
  process.env.DATABASE_URL_UNPOOLED ||
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL ||
  "postgresql://postgres:postgres@127.0.0.1:5432/app_db";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  dbCredentials: {
    url: migrationUrl,
  },
});
