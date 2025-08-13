import { prismaClient } from "../src/prisma-client";

describe("agregate", () => {
  it("should execute agregate function", async () => {
    const result = await prismaClient.product.aggregate({
      _avg: {
        price: true,
      },

      _min: {
        price: true,
        stock: true,
      },

      _max: {
        price: true,
        stock: true,
      },

      _sum: {
        price: true,
      },
    });

    console.info(result);
  });
});
