import "dotenv/config";

import { seedMockPhotos } from "../src/lib/mock-data";
import { db } from "../src/lib/db";

async function main() {
  await seedMockPhotos();
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });
