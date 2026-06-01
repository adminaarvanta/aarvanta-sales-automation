import { PrismaClient } from "@prisma/client";
import { resetAndSeedDemo } from "../src/lib/demo/seed-workspace";

const prisma = new PrismaClient();

async function main() {
  await resetAndSeedDemo(prisma);
  console.log("✓ Seeded workspace, demo user (demo@flowreach.app / demo1234)");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
