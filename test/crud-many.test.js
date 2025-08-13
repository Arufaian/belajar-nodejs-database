import { prismaClient } from "../src/prisma-client";

describe("CRUD many", () => {
  it("should create multiple customers", async () => {
    const { count } = await prismaClient.customer.createMany({
      data: [
        {
          id: "177069",
          name: "teko",
          email: "tekol@example.com",
          phone: "08123456766",
        },
        {
          id: "177017",
          name: "junaedi",
          email: "junaedi@example.com",
          phone: "08123456788",
        },
      ],
    });

    console.info(count);

    expect(count).toBe(2);
  });

  it("should update multiple customers", async () => {
    const { count } = await prismaClient.customer.updateMany({
      where: {
        id: {
          in: ["177069", "177017"],
        },
      },

      data: {
        name: "updated",
      },
    });

    console.info(count);

    expect(count).toBe(2);
  });

  it("should delete multiple customers", async () => {
    const { count } = await prismaClient.customer.deleteMany({
      where: {
        name: "updated",
      },
    });

    console.info(count);
    expect(count).toBe(2);
  });

  it("should get all customers or at least one", async () => {
    const customers = await prismaClient.customer.findMany({});

    console.info(customers);
    expect(customers.length).toBeGreaterThanOrEqual(1);
  });
});
