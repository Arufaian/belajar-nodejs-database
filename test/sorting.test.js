import { prismaClient } from "../src/prisma-client";

describe("sorting", () => {
  it("should sort customers by name ascending", async () => {
    const customers = await prismaClient.customer.findMany({
      skip: 0,
      orderBy: {
        name: "desc",
      },
    });

    console.info(customers);
  });
});
