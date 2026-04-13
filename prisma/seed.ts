import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const demoUserId = "133767f0-768d-4338-a612-50c8dc722b84";

  await prisma.product.deleteMany({
    where: { userId: demoUserId }
  });

  await prisma.product.createMany({
    data: Array.from({ length: 15 }).map((_, i) => ({
      userId: demoUserId,
      name: `Product ${i + 1}`,
      sku: `SKU-${1000 + i}`,
      category: ["Electronics", "Clothing", "Groceries", "Books"][i % 4],
      purchasePrice: parseFloat((Math.random() * 80 + 20).toFixed(2)),
      sellingPrice: parseFloat((Math.random() * 120 + 50).toFixed(2)),
      quantity: Math.floor(Math.random() * 80) + 20,
      lowStockAt: 15,
    })),
  });

  console.log(" MySQL Seed completed successfully! 15 products added.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });