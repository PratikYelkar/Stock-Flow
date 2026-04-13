"use client";

import { stockIn, stockOut } from "@/lib/actions/products";

export default function StockButtons({ productId }: { productId: string }) {
  const handleStockIn = async () => {
    const qty = prompt("Enter quantity to add (Stock In):");
    if (!qty || isNaN(Number(qty)) || Number(qty) <= 0) return;

    const formData = new FormData();
    formData.append("id", productId);
    formData.append("quantity", qty);

    try {
      await stockIn(formData);
    } catch (error: unknown) {
      alert((error instanceof Error ? error.message : "Failed to add stock") || "Failed to add stock");
    }
  };

  const handleStockOut = async () => {
    const qty = prompt("Enter quantity to remove (Stock Out):");
    if (!qty || isNaN(Number(qty)) || Number(qty) <= 0) return;

    const formData = new FormData();
    formData.append("id", productId);
    formData.append("quantity", qty);

    try {
      await stockOut(formData);
    } catch (error: unknown) {
      alert((error instanceof Error ? error.message : "Failed to reduce stock") || "Failed to reduce stock");
    }
  };

  return (
    <div className="flex gap-2">
      <button onClick={handleStockIn} className="stock-in-btn">
        + In
      </button>
      <button onClick={handleStockOut} className="stock-out-btn">
        - Out
      </button>
    </div>
  );
}