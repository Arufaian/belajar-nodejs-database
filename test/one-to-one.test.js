import { prismaClient } from "../src/prisma-client";

describe("one to one relation in prisma-client", () => {
  it("should return the result of one to one relation", async () => {
    const wallet = await prismaClient.wallet.create({
      data: {
        id: "salah",
        balance: 1000000,
        customerId: "177014",
      },

      include: {
        customer: true,
      },
    });

    console.info(wallet);
  });

  it("should create a new customer with wallet", async () => {
    const customer = await prismaClient.customer.create({
      data: {
        id: "177022",
        name: "jordi el nino",
        email: "jordi@example.com",
        phone: "083897135235",
        wallet: {
          create: {
            id: "jordi-wallet",
            balance: 500000,
          },
        },
      },

      include: {
        wallet: true,
      },
    });

    console.info(customer);
  });

  it("should find one record with one to one relation", async () => {
    const customer = await prismaClient.customer.findUnique({
      where: {
        id: "177022",
      },

      include: {
        wallet: true,
      },
    });

    console.info(customer);
  });

  it("should find multiple records with one to one relation", async () => {
    const customers = await prismaClient.customer.findMany({
      where: {
        wallet: {
          isNot: null,
        },
      },

      include: {
        wallet: true,
      },
    });

    console.info(customers);
  });
});
