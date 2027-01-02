import { prisma } from "../lib/prisma.js";
import { seedAkun } from "./seed/akun.js";

async function main() {
  await seedAkun();
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());