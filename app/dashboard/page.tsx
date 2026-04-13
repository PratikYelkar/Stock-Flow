import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Sidebar from "@/components/sidebar";
import { Package, DollarSign, AlertTriangle, TrendingUp } from "lucide-react";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const userId = user.id;

  const allProducts = await prisma.product.findMany({
    where: { userId },
    select: {
      id: true,
      name: true,
      category: true,
      purchasePrice: true,
      sellingPrice: true,
      quantity: true,
      lowStockAt: true,
      createdAt: true,
    },
  });

  const totalProducts = allProducts.length;

  const totalValue = allProducts.reduce(
    (sum, product) => sum + Number(product.sellingPrice || 0) * product.quantity,
    0
  );

  const totalStockQuantity = allProducts.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  const lowStockProducts = allProducts.filter(
    (p) => p.quantity <= (p.lowStockAt || 10)
  );

  const lowStockCount = lowStockProducts.length;

  const inStockCount = allProducts.filter((p) => p.quantity > 0).length;
  const inStockPercentage = totalProducts > 0
    ? Math.round((inStockCount / totalProducts) * 100)
    : 0;

  const recent = [...allProducts]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/dashboard" />

      <main className="ml-64 p-8">
        {/* Centered Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-2">Overview of your inventory</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 card">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-purple-100 rounded-2xl">
                <Package className="w-8 h-8 text-purple-600" />
              </div>
              <div>
                <p className="text-4xl font-bold text-gray-900">{totalProducts}</p>
                <p className="text-gray-500 text-sm">Total Products</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 card">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-green-100 rounded-2xl">
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <p className="text-4xl font-bold text-gray-900">${Number(totalValue).toFixed(2)}</p>
                <p className="text-gray-500 text-sm">Total Inventory Value</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 card">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-orange-100 rounded-2xl">
                <AlertTriangle className="w-8 h-8 text-orange-600" />
              </div>
              <div>
                <p className="text-4xl font-bold text-orange-600">{lowStockCount}</p>
                <p className="text-gray-500 text-sm">Low Stock Items</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 card">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-blue-100 rounded-2xl">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <p className="text-4xl font-bold text-gray-900">{inStockPercentage}%</p>
                <p className="text-gray-500 text-sm">In Stock</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Products */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 card">
            <h2 className="text-lg font-semibold mb-5">Recent Products</h2>
            <div className="space-y-4">
              {recent.length > 0 ? (
                recent.map((product) => (
                  <div key={product.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.category || "—"}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${Number(product.sellingPrice).toFixed(2)}</p>
                      <p className="text-sm text-gray-500">{product.quantity} units</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-10">No products added yet</p>
              )}
            </div>
          </div>

          {/* Low Stock Alert */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 card">
            <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Low Stock Alert
            </h2>

            {lowStockCount > 0 ? (
              <div className="space-y-3">
                {lowStockProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex justify-between items-center p-4 bg-red-50 border border-red-100 rounded-xl"
                  >
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.category || "—"}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-red-600 font-semibold">
                        Only {product.quantity} left
                      </p>
                      <p className="text-xs text-gray-500">
                        Threshold: {product.lowStockAt || 10}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-green-600 text-lg">🎉 All products are well stocked!</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}