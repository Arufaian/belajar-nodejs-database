import { PrismaClient } from "@prisma/client";

describe("Prisma Client", () => {
  it("should connect to the database", async () => {
    const prisma = new PrismaClient();

    await prisma.$connect();

    await prisma.$disconnect();
  });
});
