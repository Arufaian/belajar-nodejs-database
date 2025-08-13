import { prismaClient } from "../src/prisma-client";

describe("select field", () => {
  it("should select spesific fields", async () => {
    const customers = await prismaClient.customer.findMany({
      select: {
        id: true,
        name: true,
      },
    });

    console.info(customers);

    expect(customers).toBeDefined();
  });
});
