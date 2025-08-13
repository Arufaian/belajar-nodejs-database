import { prismaClient } from "../src/prisma-client";

describe("pagination", () => {
  it("should paginate customers", async () => {
    const page1 = await prismaClient.customer.findMany({
      skip: 0,
      take: 2,
    });

    const page2 = await prismaClient.customer.findMany({
      skip: 2,
      take: 2,
    });

    console.info(page1);
    console.info(page2);
    expect(page1.length).toBeGreaterThanOrEqual(1);
  });
});
