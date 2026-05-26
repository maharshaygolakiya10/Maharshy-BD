"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Badge from "@/components/ui/Badge";
import { useCart } from "@/context/CartContext";
import { useAdmin } from "@/context/AdminContext";

const categories = ["All", "dog", "cat", "bird", "fish"];
const catEmoji = { dog: "🐕", cat: "🐈", bird: "🐦", fish: "🐟" };

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "All";
  const [active, setActive] = useState(
    categories.includes(initialCat) ? initialCat : "All"
  );
  const { addToCart } = useCart();
  const { products } = useAdmin();

  const visible = products.filter(
    (p) => p.active && (active === "All" || p.category === active)
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">All Products</h1>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  active === cat
                    ? "bg-orange-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                }`}
              >
                {cat === "All" ? "All Pets" : `${catEmoji[cat]} ${cat.charAt(0).toUpperCase() + cat.slice(1)}`}
              </button>
            ))}
          </div>

          {/* Grid */}
          {visible.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <div className="text-5xl mb-3">🔍</div>
              <p>No products found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visible.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                  <Link href={`/product/${product.id}`}>
                    <div className="relative h-56 bg-gray-100 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => { e.target.style.display = "none"; }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center text-7xl text-gray-200">
                        {catEmoji[product.category]}
                      </div>
                      {product.tag && (
                        <div className="absolute top-3 left-3">
                          <Badge tag={product.tag} />
                        </div>
                      )}
                    </div>
                  </Link>
                  <div className="p-5">
                    <Link href={`/product/${product.id}`}>
                      <h3 className="font-semibold text-gray-800 hover:text-orange-500 transition-colors mb-1">{product.name}</h3>
                    </Link>
                    <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-orange-500 font-bold text-xl">₹{product.price.toLocaleString()}</span>
                      <button
                        onClick={() => addToCart(product)}
                        disabled={product.stock === 0}
                        className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                      >
                        {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
