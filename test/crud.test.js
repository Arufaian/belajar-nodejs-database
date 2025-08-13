import { prismaClient } from "../src/prisma-client";

describe("CRUD operation", () => {
  it("should create a new customer", async () => {
    const customer = await prismaClient.customer.create({
      data: {
        id: "177013",
        name: "alfian ilyasya",
        email: "alfianilyasya13@gmail.com",
        phone: "08123456789",
      },
    });

    console.info(customer);
  });

  it("should update a customer", async () => {
    const customer = await prismaClient.customer.update({
      data: {
        name: "joni kurniawan",
      },

      where: {
        id: "177013",
      },
    });

    console.info(customer);

    expect(customer.name).toBe("joni kurniawan");
  });

  it("should read a customer based on unique attribute", async () => {
    const customer = await prismaClient.customer.findUnique({
      where: {
        id: "177013",
      },
    });

    console.info(customer);

    expect(customer.id).toBe("177013");
  });

  it("should delete a customer", async () => {
    const customer = await prismaClient.customer.delete({
      where: {
        id: "177013",
      },
    });

    console.info(customer);

    expect(customer.id).toBe("177013");
  });
});
