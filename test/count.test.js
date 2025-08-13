import { prismaClient } from "../src/prisma-client";

describe("count", () => {
  it("should return the result of the count function", async () => {
    const result = await prismaClient.customer.count({
      where: {
        name: "jamal maulana",
      },
    });

    console.info(result);
    expect(result).toBe(1);
  });
});
