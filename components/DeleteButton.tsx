"use client";

import { deleteProduct } from "@/lib/actions/products";

export default function DeleteButton({ productId }: { productId: string }) {
  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    const formData = new FormData();
    formData.append("id", productId);

    try {
      await deleteProduct(formData);
    } catch (error) {
      alert("Failed to delete product. Please try again.");
    }
  };

  return (
    <button onClick={handleDelete} className="delete-btn">
      Delete
    </button>
  );
}