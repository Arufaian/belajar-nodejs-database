import { prismaClient } from "../src/prisma-client";

describe("create product", () => {
  it("should create multiple products", async () => {
    const { count } = await prismaClient.product.createMany({
      data: [
        {
          id: "p003",
          name: "odol Pepsodent 75g",
          price: 8000,
          stock: 20,
          category: "alat mandi",
        },
        {
          id: "p004",
          name: "shampoo Lifebuoy 170ml",
          price: 17000,
          stock: 10,
          category: "alat mandi",
        },
        {
          id: "p005",
          name: "indomie goreng",
          price: 3500,
          stock: 100,
          category: "makanan instan",
        },
        {
          id: "p006",
          name: "pop mie ayam bawang",
          price: 6500,
          stock: 40,
          category: "makanan instan",
        },
        {
          id: "p007",
          name: "beras 5kg",
          price: 68000,
          stock: 30,
          category: "sembako",
        },
        {
          id: "p008",
          name: "minyak goreng 1L",
          price: 16000,
          stock: 25,
          category: "sembako",
        },
        {
          id: "p009",
          name: "gula pasir 1kg",
          price: 14500,
          stock: 40,
          category: "sembako",
        },
        {
          id: "p010",
          name: "susu UHT Indomilk 1L",
          price: 17000,
          stock: 35,
          category: "minuman",
        },
        {
          id: "p011",
          name: "teh botol sosro 350ml",
          price: 4000,
          stock: 60,
          category: "minuman",
        },
        {
          id: "p012",
          name: "kopi kapal api sachet",
          price: 1500,
          stock: 100,
          category: "minuman",
        },
        {
          id: "p013",
          name: "air mineral Aqua 600ml",
          price: 4000,
          stock: 50,
          category: "minuman",
        },
        {
          id: "p014",
          name: "sabun cuci piring Sunlight 200ml",
          price: 7000,
          stock: 20,
          category: "alat kebersihan",
        },
        {
          id: "p015",
          name: "detergen Rinso 800g",
          price: 19000,
          stock: 18,
          category: "alat kebersihan",
        },
        {
          id: "p016",
          name: "sapu ijuk",
          price: 12000,
          stock: 10,
          category: "alat kebersihan",
        },
        {
          id: "p017",
          name: "masker medis 3ply isi 50",
          price: 18000,
          stock: 12,
          category: "kesehatan",
        },
        {
          id: "p018",
          name: "obat paracetamol 500mg (isi 10)",
          price: 6000,
          stock: 35,
          category: "kesehatan",
        },
        {
          id: "p019",
          name: "minyak kayu putih 60ml",
          price: 12000,
          stock: 20,
          category: "kesehatan",
        },
        {
          id: "p020",
          name: "obat antiseptik Betadine 30ml",
          price: 14500,
          stock: 15,
          category: "kesehatan",
        },
      ],
    });

    console.info(count);

    expect(count).toBeGreaterThan(1);
  });
});
