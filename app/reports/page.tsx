import Sidebar from "@/components/sidebar";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { format } from "date-fns";

export default async function ReportsPage() {
  const user = await getCurrentUser();
  const userId = user.id;

  const products = await prisma.product.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      name: true,
      sku: true,
      category: true,
      quantity: true,
      purchasePrice: true,
      sellingPrice: true,
      updatedAt: true,
      lowStockAt: true,
    },
  });

  const totalProducts = products.length;
  const totalStockValue = products.reduce(
    (sum, p) => sum + Number(p.sellingPrice || 0) * p.quantity,
    0
  );
  const lowStockCount = products.filter(p => p.quantity <= (p.lowStockAt || 10)).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/reports" />

      <main className="ml-64 p-8">
        {/* Premium Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white px-6 py-2 rounded-full border border-gray-200 mb-4">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-600">Live Inventory Report</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 tracking-tighter">Reports</h1>
          <p className="text-xl text-gray-500 mt-3 max-w-md mx-auto">
            Comprehensive overview of your stock performance
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-3xl p-8 border border-gray-100 card">
            <div className="text-sm text-gray-500 mb-1">Total Products</div>
            <div className="text-6xl font-bold text-gray-900">{totalProducts}</div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 card">
            <div className="text-sm text-gray-500 mb-1">Total Stock Value</div>
            <div className="text-6xl font-bold text-green-600">
              ${Number(totalStockValue).toFixed(0)}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-gray-100 card">
            <div className="text-sm text-gray-500 mb-1">Low Stock Items</div>
            <div className="text-6xl font-bold text-orange-600">{lowStockCount}</div>
          </div>
        </div>

        {/* Reports Table */}
        <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden card">
          <div className="px-10 py-7 border-b flex items-center justify-between bg-gray-50">
            <h2 className="text-2xl font-semibold text-gray-900">All Products Report</h2>
            <div className="text-sm text-gray-500">
              {totalProducts} items • Last updated: {products.length > 0 ? format(new Date(products[0].updatedAt), "dd MMM yyyy") : "—"}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="px-10 py-6 text-left font-semibold text-gray-600">Product</th>
                  <th className="px-10 py-6 text-center font-semibold text-gray-600">SKU</th>
                  <th className="px-10 py-6 text-center font-semibold text-gray-600">Category</th>
                  <th className="px-10 py-6 text-center font-semibold text-gray-600">Quantity</th>
                  <th className="px-10 py-6 text-right font-semibold text-gray-600">Selling Price</th>
                  <th className="px-10 py-6 text-center font-semibold text-gray-600">Last Updated</th>
                  <th className="px-10 py-6 text-center font-semibold text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => {
                  const isLowStock = product.quantity <= (product.lowStockAt || 10);
                  return (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-10 py-6">
                        <div>
                          <p className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                            {product.name}
                          </p>
                        </div>
                      </td>
                      <td className="px-10 py-6 text-center text-gray-500 font-mono">
                        {product.sku || "—"}
                      </td>
                      <td className="px-10 py-6 text-center text-gray-500">
                        {product.category || "—"}
                      </td>
                      <td className="px-10 py-6 text-center">
                        <span className={`font-bold text-lg ${isLowStock ? "text-red-600" : "text-green-600"}`}>
                          {product.quantity}
                        </span>
                      </td>
                      <td className="px-10 py-6 text-right font-semibold">
                        ${Number(product.sellingPrice).toFixed(2)}
                      </td>
                      <td className="px-10 py-6 text-center text-sm text-gray-500">
                        {format(new Date(product.updatedAt), "dd MMM yyyy")}
                      </td>
                      <td className="px-10 py-6 text-center">
                        {isLowStock ? (
                          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-red-100 text-red-700">
                            Low Stock
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                            Healthy
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {products.length === 0 && (
            <div className="py-24 text-center">
              <p className="text-3xl text-gray-300 mb-4">📊</p>
              <p className="text-xl text-gray-500">No data available</p>
              <p className="text-gray-400 mt-2">Add products to see detailed reports</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}