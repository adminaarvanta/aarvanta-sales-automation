import { execSync } from "node:child_process";

const url = process.env.DATABASE_URL ?? "";
const isPostgres =
  url.startsWith("postgres://") || url.startsWith("postgresql://");

if (!isPostgres) {
  console.log(
    "Skipping db push: no PostgreSQL DATABASE_URL (add Neon/Supabase URL on Vercel to enable demo login)."
  );
  process.exit(0);
}

console.log("Applying Prisma schema to PostgreSQL…");
execSync("npx prisma db push --skip-generate --accept-data-loss", {
  stdio: "inherit",
});
