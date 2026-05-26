"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Badge from "@/components/ui/Badge";
import { useCart } from "@/context/CartContext";
import { useAdmin } from "@/context/AdminContext";

const catEmoji = { dog: "🐕", cat: "🐈", bird: "🐦", fish: "🐟" };

export default function ProductDetail() {
  const { id } = useParams();
  const { products } = useAdmin();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  const product = products.find((p) => p.id === Number(id) && p.active);
  const related = products.filter(
    (p) => p.active && p.category === product?.category && p.id !== product?.id
  ).slice(0, 4);

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl mb-4">😔</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Product not found</h1>
            <Link href="/shop" className="text-orange-500 hover:underline">← Back to Shop</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-orange-500">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/shop" className="hover:text-orange-500">Shop</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="relative h-96 lg:h-[500px] bg-gray-100 rounded-2xl overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                onError={(e) => { e.target.style.display = "none"; }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-9xl text-gray-200">
                {catEmoji[product.category]}
              </div>
              {product.tag && (
                <div className="absolute top-4 left-4">
                  <Badge tag={product.tag} />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col justify-center">
              <div className="text-sm text-orange-500 font-semibold uppercase tracking-wider mb-2 capitalize">
                {product.category} Accessories
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              <p className="text-4xl font-extrabold text-orange-500 mb-6">₹{product.price.toLocaleString()}</p>
              <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

              {/* Stock */}
              <p className={`text-sm font-medium mb-6 ${product.stock > 0 ? "text-green-600" : "text-red-500"}`}>
                {product.stock > 5 ? `✓ In Stock (${product.stock} available)` : product.stock > 0 ? `⚠ Only ${product.stock} left!` : "✗ Out of Stock"}
              </p>

              {/* Qty + Cart */}
              {product.stock > 0 && (
                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100 font-bold text-lg"
                    >−</button>
                    <span className="px-4 py-3 font-semibold text-lg w-16 text-center">{qty}</span>
                    <button
                      onClick={() => setQty(Math.min(product.stock, qty + 1))}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100 font-bold text-lg"
                    >+</button>
                  </div>
                  <button
                    onClick={() => addToCart(product, qty)}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-xl transition-all hover:scale-[1.02] shadow-md shadow-orange-200"
                  >
                    Add to Cart
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div className="mt-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {related.map((p) => (
                  <Link key={p.id} href={`/product/${p.id}`} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                    <div className="relative h-36 bg-gray-100 overflow-hidden">
                      <Image src={p.image} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" onError={(e) => { e.target.style.display = "none"; }} />
                      <div className="absolute inset-0 flex items-center justify-center text-5xl text-gray-200">{catEmoji[p.category]}</div>
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-medium text-gray-800 line-clamp-2">{p.name}</p>
                      <p className="text-orange-500 font-bold mt-1">₹{p.price.toLocaleString()}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
