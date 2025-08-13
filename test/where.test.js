import { prismaClient } from "../src/prisma-client";

describe("where clause in prisma-client", () => {
  it("should return the result ef where clause when category field are 'makanan instan' OR 'sembako", async () => {
    const result = await prismaClient.product.findMany({
      where: {
        OR: [
          {
            category: "makanan instan",
          },
          {
            category: "sembako",
          },
        ],
      },

      orderBy: [
        {
          name: "asc",
        },
      ],
    });

    console.info(result);
  });
});
