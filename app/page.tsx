import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 font-sans">

      {/* ================= NAVBAR ================= */}
      <nav className="w-full bg-white shadow-md py-4 px-10 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="RetailHub Logo"
            width={40}
            height={40}
          />
          <span className="text-xl font-bold text-gray-800">RetailHub</span>
        </div>

        <div className="hidden md:flex gap-8 font-medium text-gray-700">
          <Link href="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <Link href="/products" className="hover:text-blue-600 transition">
            Products
          </Link>
          <Link href="/about" className="hover:text-blue-600 transition">
            About
          </Link>
          <Link href="/contact" className="hover:text-blue-600 transition">
            Contact
          </Link>
        </div>

        <div className="flex gap-4">
          <Link
            href="/login"
            className="px-5 py-2 rounded-full border border-blue-600 text-blue-600 hover:bg-blue-50 transition"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex flex-col items-center justify-center flex-grow px-10 py-20">

        {/* Hero Section */}
        <div className="text-center max-w-2xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Smart Sales & Inventory Management
          </h2>

          <p className="text-lg text-gray-600 mb-10">
            Manage products, track sales, monitor inventory, and grow your 
            retail business efficiently with RetailHub Sales System.
          </p>

          <div className="flex gap-6 justify-center">
            <Link
              href="/login"
              className="px-8 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              Get Started
            </Link>

            <Link
              href="/products"
              className="px-8 py-3 rounded-full border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition"
            >
              Browse Products
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 w-full max-w-5xl">
          
          <div className="p-6 rounded-xl bg-white shadow-lg">
            <h3 className="text-xl font-semibold mb-3">📦 Inventory Tracking</h3>
            <p className="text-gray-600">
              Monitor stock levels in real-time and prevent out-of-stock issues.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white shadow-lg">
            <h3 className="text-xl font-semibold mb-3">💳 Sales Monitoring</h3>
            <p className="text-gray-600">
              Track daily, weekly, and monthly sales performance easily.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white shadow-lg">
            <h3 className="text-xl font-semibold mb-3">📊 Reports & Analytics</h3>
            <p className="text-gray-600">
              Generate business insights to make smarter retail decisions.
            </p>
          </div>

        </div>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="bg-white border-t mt-10">
        <div className="max-w-6xl mx-auto px-10 py-8 grid md:grid-cols-3 gap-8 text-gray-600">

          <div>
            <h4 className="text-lg font-bold text-gray-800 mb-3">RetailHub</h4>
            <p>
              A modern retail sales and inventory management system
              designed to simplify your business operations.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-800 mb-3">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
              <li><Link href="/products" className="hover:text-blue-600">Products</Link></li>
              <li><Link href="/login" className="hover:text-blue-600">Login</Link></li>
              <li><Link href="/signup" className="hover:text-blue-600">Sign Up</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-800 mb-3">Contact</h4>
            <p>Email: support@retailhub.com</p>
            <p>Phone: +63 912 345 6789</p>
          </div>

        </div>

        <div className="text-center py-4 border-t text-gray-500 text-sm">
          © {new Date().getFullYear()} RetailHub. All rights reserved.
        </div>
      </footer>

    </div>
  );
}