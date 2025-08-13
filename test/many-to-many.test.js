import { prismaClient } from "../src/prisma-client";

describe("many-to-many relationships", () => {
  it("should create a many-to-many relationship", async () => {
    const like = await prismaClient.like.create({
      data: {
        customerId: "177013",
        productId: "p006",
      },

      include: {
        customer: true,
        product: true,
      },
    });

    console.info(like);
  });

  it("should find unique many-to-many relationship", async () => {
    const customer = await prismaClient.customer.findUnique({
      where: {
        id: "177022",
      },

      include: {
        like: {
          include: {
            product: true,
          },
        },
      },
    });

    console.info(customer);
  });

  it("should find multiple customers whose liked products that contain a specific string", async () => {
    const customers = await prismaClient.customer.findMany({
      where: {
        like: {
          some: {
            product: {
              name: {
                contains: "pop mie",
              },
            },
          },
        },
      },

      include: {
        like: {
          include: {
            product: true,
          },
        },
      },
    });

    console.info(customers);
  });

  it("should create love many-to-many relationship with implicit", async () => {
    const customer = await prismaClient.customer.update({
      where: {
        id: "177022",
      },

      data: {
        loves: {
          connect: [
            {
              id: "p006",
            },
            {
              id: "p010",
            },
          ],
        },
      },

      include: {
        loves: true,
      },
    });

    console.info(customer);
  });
});
