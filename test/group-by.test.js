import { prismaClient } from "../src/prisma-client";

describe("gruping", () => {
  it("should return the result of the grupby function", async () => {
    const result = await prismaClient.product.groupBy({
      by: ["category"],

      _avg: {
        price: true,
        stock: true,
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

  it("should return the result of the grupby and having", async () => {
    const result = await prismaClient.product.groupBy({
      by: ["category"],

      _avg: {
        price: true,
        stock: true,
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

      having: {
        price: {
          _avg: {
            gt: 20000,
          },
        },
      },
    });

    console.info(result);
  });
});
