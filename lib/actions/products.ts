"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "../auth";
import { prisma } from "../prisma";
import { z } from "zod";

const ProductSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  sku: z.string().optional(),
  category: z.string().optional(),
  purchasePrice: z.coerce.number().nonnegative("Purchase price must be non-negative"),
  sellingPrice: z.coerce.number().nonnegative("Selling price must be non-negative"),
  quantity: z.coerce.number().int().min(0, "Quantity must be non-negative"),
  lowStockAt: z.coerce.number().int().min(1).default(10),
});

// Create Product
export async function createProduct(formData: FormData) {
  const user = await getCurrentUser();

  const parsed = ProductSchema.safeParse({
    name: formData.get("name"),
    sku: formData.get("sku") || undefined,
    category: formData.get("category") || undefined,
    purchasePrice: formData.get("purchasePrice"),
    sellingPrice: formData.get("sellingPrice"),
    quantity: formData.get("quantity"),
    lowStockAt: formData.get("lowStockAt") || 10,
  });

  if (!parsed.success) {
    throw new Error("Validation failed: " + parsed.error.issues.map(e => e.message).join(", "));
  }

  try {
    await prisma.product.create({
      data: { ...parsed.data, userId: user.id },
    });

    revalidatePath("/dashboard");
    revalidatePath("/inventory");
  } catch (error) {
    console.error(error);
    throw new Error("Failed to create product.");
  }

  redirect("/inventory");
}

// Update Product
export async function updateProduct(formData: FormData) {
  const user = await getCurrentUser();
  const id = String(formData.get("id") || "");

  const parsed = ProductSchema.safeParse({
    name: formData.get("name"),
    sku: formData.get("sku") || undefined,
    category: formData.get("category") || undefined,
    purchasePrice: formData.get("purchasePrice"),
    sellingPrice: formData.get("sellingPrice"),
    quantity: formData.get("quantity"),
    lowStockAt: formData.get("lowStockAt") || 10,
  });

  if (!parsed.success) {
    throw new Error("Validation failed");
  }

  try {
    await prisma.product.update({
      where: { id, userId: user.id },
      data: parsed.data,
    });

    revalidatePath("/dashboard");
    revalidatePath("/inventory");
  } catch (error) {
    console.error(error);
    throw new Error("Failed to update product.");
  }

  redirect("/inventory");
}

// Delete Product
export async function deleteProduct(formData: FormData) {
  const user = await getCurrentUser();
  const id = String(formData.get("id") || "");

  await prisma.product.deleteMany({
    where: { id, userId: user.id },
  });

  revalidatePath("/dashboard");
  revalidatePath("/inventory");
}

// Stock In
export async function stockIn(formData: FormData) {
  const user = await getCurrentUser();
  const id = String(formData.get("id") || "");
  const quantity = parseInt(String(formData.get("quantity") || "0"));

  if (quantity <= 0) throw new Error("Quantity must be greater than 0");

  try {
    await prisma.product.update({
      where: { id, userId: user.id },
      data: { quantity: { increment: quantity } },
    });

    revalidatePath("/dashboard");
    revalidatePath("/inventory");
  } catch (error) {
    throw new Error("Failed to add stock");
  }
}

// Stock Out
export async function stockOut(formData: FormData) {
  const user = await getCurrentUser();
  const id = String(formData.get("id") || "");
  const quantity = parseInt(String(formData.get("quantity") || "0"));

  if (quantity <= 0) throw new Error("Quantity must be greater than 0");

  try {
    const product = await prisma.product.findUnique({
      where: { id, userId: user.id },
    });

    if (!product || product.quantity < quantity) {
      throw new Error("Not enough stock available");
    }

    await prisma.product.update({
      where: { id, userId: user.id },
      data: { quantity: { decrement: quantity } },
    });

    revalidatePath("/dashboard");
    revalidatePath("/inventory");
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to reduce stock";
    throw new Error(message);
  }
}