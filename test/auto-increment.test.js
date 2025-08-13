import { prismaClient } from "../src/prisma-client";

describe("auto increment in prisma-client", () => {
  it("should fill the id field with auto increment value", async () => {
    const category = await prismaClient.category.create({
      data: {
        name: "makanan instan",
      },
    });

    console.info(category);

    expect(category.id).toBeDefined();
  });
});
