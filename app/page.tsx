import Link from "next/link";
import { stackServerApp } from "@/stack/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const user = await stackServerApp.getUser();
  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(at_top_right,#a855f710_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(at_bottom_left,#3b82f610_0%,transparent_50%)]"></div>

      {/* Navigation */}
      <nav className="relative z-50 flex justify-between items-center px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white rounded-2xl flex items-center justify-center text-xl">
            📦
          </div>
          <span className="text-white text-2xl font-bold tracking-tighter">StockFlow</span>
        </div>

        <div className="flex items-center gap-8 text-sm text-gray-300">
          <a href="#features" className="hover:text-white transition">Features</a>
          <Link href="/sign-in" className="px-6 py-2.5 bg-white text-black rounded-2xl font-medium hover:bg-gray-100 transition">
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full mb-8">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-white text-sm font-medium">Professional Inventory Management</span>
        </div>

        <h1 className="text-7xl md:text-8xl font-bold text-white tracking-tighter leading-none mb-6">
          Smart Stock.<br />
          Simple Control.
        </h1>

        <p className="max-w-2xl text-xl text-gray-400 mb-12">
          Manage your inventory with confidence. Track products, monitor stock levels, 
          and make smarter business decisions — all in one elegant platform.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/sign-in"
            className="px-10 py-4 bg-white text-black font-semibold rounded-2xl text-lg hover:bg-gray-100 transition-all active:scale-95"
          >
            Get Started Free
          </Link>
          
          <a
            href="#features"
            className="px-10 py-4 border border-white/30 text-white font-medium rounded-2xl text-lg hover:bg-white/10 backdrop-blur transition-all"
          >
            See Features
          </a>
        </div>
      </div>

      {/* Features Section with Animations */}
      <div id="features" className="relative z-10 bg-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Powerful Features</h2>
            <p className="text-gray-600 mt-4 text-lg">Everything you need to manage your inventory efficiently</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature Cards with Staggered Animation */}
            <div className="group bg-gray-50 p-8 rounded-3xl card hover:scale-[1.02] transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                📦
              </div>
              <h3 className="text-2xl font-semibold mb-3">Product Management</h3>
              <p className="text-gray-600">Add, edit, and organize products with SKU, category, purchase & selling price.</p>
            </div>

            <div className="group bg-gray-50 p-8 rounded-3xl card hover:scale-[1.02] transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                ↕️
              </div>
              <h3 className="text-2xl font-semibold mb-3">Stock In & Out</h3>
              <p className="text-gray-600">Quickly update stock levels with Stock In and Stock Out functionality. Auto quantity tracking.</p>
            </div>

            <div className="group bg-gray-50 p-8 rounded-3xl card hover:scale-[1.02] transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                ⚠️
              </div>
              <h3 className="text-2xl font-semibold mb-3">Low Stock Alerts</h3>
              <p className="text-gray-600">Get notified when products reach low stock levels. Never run out unexpectedly.</p>
            </div>

            <div className="group bg-gray-50 p-8 rounded-3xl card hover:scale-[1.02] transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                📊
              </div>
              <h3 className="text-2xl font-semibold mb-3">Detailed Reports</h3>
              <p className="text-gray-600">View comprehensive reports with last updated dates and stock status.</p>
            </div>

            <div className="group bg-gray-50 p-8 rounded-3xl card hover:scale-[1.02] transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                🔍
              </div>
              <h3 className="text-2xl font-semibold mb-3">Smart Search</h3>
              <p className="text-gray-600">Instantly find any product using powerful search and filtering.</p>
            </div>

            <div className="group bg-gray-50 p-8 rounded-3xl card hover:scale-[1.02] transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                📈
              </div>
              <h3 className="text-2xl font-semibold mb-3">Real-time Dashboard</h3>
              <p className="text-gray-600">Beautiful dashboard showing total value, low stock alerts, and recent activity.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-zinc-900 py-20 text-center relative z-10">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to take control of your inventory?</h2>
          <Link
            href="/sign-in"
            className="inline-block px-12 py-4 bg-white text-black font-semibold rounded-2xl text-lg hover:bg-gray-100 transition-all"
          >
            Start Managing Now
          </Link>
        </div>
      </div>
    </div>
  );
}