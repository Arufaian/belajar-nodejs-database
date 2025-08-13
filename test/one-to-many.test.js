import { prismaClient } from "../src/prisma-client";

describe("one to many realationships", () => {
  it("should create a one to many relationship", async () => {
    const comment = await prismaClient.comment.create({
      data: {
        customerId: "177013",
        title: "keluh kesah remaja",
        content: "pak mules pengen berak",
      },

      include: {
        customer: true,
      },
    });

    console.info(comment);
  });

  it("should create a customer with comments", async () => {
    const customer = await prismaClient.customer.create({
      data: {
        id: "177033",
        name: "tuti",
        email: "tuti@example.com",
        phone: "021888889977",
        comments: {
          createMany: {
            data: [
              {
                title: "keluh kesah remaja",
                content: "aku suka sama dia dianya nggak",
              },
              {
                title: "keluh kesah remaja part 2",
                content: "kapanyh dia nembaka akuu",
              },
            ],
          },
        },
      },

      include: {
        comments: true,
      },
    });

    console.info(customer);
  });

  it("should find a customer with comments that contain a spesific title", async () => {
    const customers = await prismaClient.customer.findMany({
      where: {
        comments: {
          some: {
            title: {
              contains: "keluh kesah",
            },
          },
        },
      },

      include: {
        comments: true,
      },
    });

    console.info(customers);
  });
});
