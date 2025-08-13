import { prismaClient } from "../src/prisma-client";

describe("transaction", () => {
  it("should execute sequential transactions", async () => {
    const [udin, budi] = await prismaClient.$transaction([
      prismaClient.customer.create({
        data: {
          id: "177013",
          name: "udin sedunia",
          email: "udin@example.com",
          phone: "08123456789",
        },
      }),

      prismaClient.customer.create({
        data: {
          id: "177014",
          name: "budi setiawan",
          email: "budi@example.com",
          phone: "08123456780",
        },
      }),
    ]);

    expect(udin.id).toBe("177013");

    expect(budi.id).toBe("177014");
  });

  it("should execute interactive transactions", async () => {
    const [jamal, joni] = await prismaClient.$transaction(
      async (tx) => {
        const jamal = await tx.customer.create({
          data: {
            id: "177015",
            name: "jamal maulana",
            email: "jamal@example.com",
            phone: "08123456782",
          },
        });

        const joni = await tx.customer.create({
          data: {
            id: "177019",
            name: "joni joji yes papa",
            email: "joni@example.com",
            phone: "08123456783",
          },
        });

        return [jamal, joni];
      },
      { timeout: 10000 }
    );

    expect(jamal.name).toBe("jamal maulana");

    expect(joni.name).toBe("joni joji yes papa");
  });
});
