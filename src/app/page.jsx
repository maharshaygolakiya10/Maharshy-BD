"use client";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Badge from "@/components/ui/Badge";
import { useCart } from "@/context/CartContext";
import { useAdmin } from "@/context/AdminContext";

const categories = [
  { id: "dog", label: "Dogs", emoji: "🐕", color: "bg-orange-50 hover:bg-orange-100 border-orange-200" },
  { id: "cat", label: "Cats", emoji: "🐈", color: "bg-blue-50 hover:bg-blue-100 border-blue-200" },
  { id: "bird", label: "Birds", emoji: "🐦", color: "bg-green-50 hover:bg-green-100 border-green-200" },
  { id: "fish", label: "Fish", emoji: "🐟", color: "bg-cyan-50 hover:bg-cyan-100 border-cyan-200" },
];

const trustItems = [
  { icon: "🚚", title: "Free Shipping", desc: "On orders above ₹999" },
  { icon: "↩️", title: "Easy Returns", desc: "7-day hassle-free returns" },
  { icon: "💬", title: "24/7 Support", desc: "Always here to help" },
  { icon: "🔒", title: "Secure Payment", desc: "100% safe & encrypted" },
];

export default function Home() {
  const { addToCart } = useCart();
  const { products } = useAdmin();
  const featured = products.filter((p) => p.active && p.tag === "Best Seller").slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50 py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <div className="text-6xl mb-4">🐾</div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 mb-4 leading-tight">
              Everything Your<br />
              <span className="text-orange-500">Pet Deserves</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-xl mx-auto">
              Premium accessories for dogs, cats, birds, and fish — delivered to your door.
            </p>
            <Link
              href="/shop"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all hover:scale-105 shadow-lg shadow-orange-200"
            >
              Shop Now →
            </Link>
          </div>
        </section>

        {/* Shop by Pet */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Shop by Pet</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.id}`}
                  className={`${cat.color} border-2 rounded-2xl p-8 text-center transition-all hover:scale-105 hover:shadow-md`}
                >
                  <div className="text-5xl mb-3">{cat.emoji}</div>
                  <div className="font-bold text-gray-800 text-lg">{cat.label}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        {featured.length > 0 && (
          <section className="py-16 px-4 bg-gray-50">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-3xl font-bold text-gray-900">Best Sellers</h2>
                <Link href="/shop" className="text-orange-500 hover:text-orange-600 font-medium">View all →</Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featured.map((product) => (
                  <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
                    <Link href={`/product/${product.id}`}>
                      <div className="relative h-52 bg-gray-100 overflow-hidden">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => { e.target.style.display = "none"; }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center text-6xl text-gray-300">
                          {product.category === "dog" ? "🐕" : product.category === "cat" ? "🐈" : product.category === "bird" ? "🐦" : "🐟"}
                        </div>
                        <div className="absolute top-3 left-3">
                          <Badge tag={product.tag} />
                        </div>
                      </div>
                    </Link>
                    <div className="p-4">
                      <Link href={`/product/${product.id}`}>
                        <h3 className="font-semibold text-gray-800 hover:text-orange-500 transition-colors line-clamp-2 mb-2">{product.name}</h3>
                      </Link>
                      <div className="flex items-center justify-between">
                        <span className="text-orange-500 font-bold text-lg">₹{product.price.toLocaleString()}</span>
                        <button
                          onClick={() => addToCart(product)}
                          className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Trust Bar */}
        <section className="py-12 px-4 bg-white border-t">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {trustItems.map((item) => (
                <div key={item.title} className="text-center">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="font-semibold text-gray-800">{item.title}</div>
                  <div className="text-sm text-gray-500 mt-1">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
