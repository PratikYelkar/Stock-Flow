import Sidebar from "@/components/sidebar";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";
import StockButtons from "@/components/StockButtons";

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const user = await getCurrentUser();
  const userId = user.id;

  const params = await searchParams;
  const q = (params.q ?? "").trim();
  const page = Math.max(1, Number(params.page ?? 1));
  const pageSize = 10;

  const where = {
    userId,
    ...(q ? { 
      name: { contains: q, mode: "insensitive" as const } 
    } : {}),
  };

  const [totalCount, products] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/inventory" />

      <main className="ml-64 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Inventory</h1>
            <p className="text-gray-500">Manage your products and stock levels</p>
          </div>
          <Link href="/add-product" className="btn-primary flex items-center gap-2">
            + Add New Product
          </Link>
        </div>

        {/* Search */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 mb-8 card">
          <form className="flex gap-3" action="/inventory" method="GET">
            <input
              name="q"
              defaultValue={q}
              placeholder="Search by product name..."
              className="flex-1 px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button type="submit" className="btn-primary px-10">
              Search
            </button>
          </form>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden card">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-600">Product Name</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-600">SKU</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-600">Category</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-600">Purchase Price</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-600">Selling Price</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-600">Quantity</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-600">Low Stock</th>
                <th className="px-6 py-4 text-center text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-center">{product.name}</td>
                  <td className="px-6 py-4 text-gray-500 text-center">{product.sku || "-"}</td>
                  <td className="px-6 py-4 text-gray-500 text-center">{product.category || "-"}</td>
                  <td className="px-6 py-4 text-center">${Number(product.purchasePrice).toFixed(2)}</td>
                  <td className="px-6 py-4 font-medium text-center">${Number(product.sellingPrice).toFixed(2)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`font-semibold ${product.quantity < (product.lowStockAt || 10) ? "text-red-600" : "text-green-600"}`}>
                      {product.quantity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-gray-500">{product.lowStockAt || 10}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-3">
                      <Link href={`/edit-product/${product.id}`} className="edit-btn">
                        Edit
                      </Link>
                      <StockButtons productId={product.id} />
                      <DeleteButton productId={product.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {products.length === 0 && (
            <div className="p-16 text-center text-gray-500">
              No products found. Start by adding your first product.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}