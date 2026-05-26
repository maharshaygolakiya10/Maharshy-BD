"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { useAdmin } from "@/context/AdminContext";

export default function Checkout() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const { orders, saveOrders } = useAdmin();
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address: "", city: "", pincode: "",
  });
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", holder: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Full name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Valid email required";
    if (!/^\d{10}$/.test(form.phone)) errs.phone = "10-digit phone number required";
    if (!form.address.trim()) errs.address = "Address is required";
    if (!form.city.trim()) errs.city = "City is required";
    if (!/^\d{6}$/.test(form.pincode)) errs.pincode = "6-digit pincode required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));

    const order = {
      id: `ORD-${Date.now()}`,
      customer: form,
      items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, image: i.image })),
      total: subtotal,
      status: "Pending",
      date: new Date().toISOString(),
    };

    const updated = [order, ...orders];
    saveOrders(updated);
    localStorage.setItem("lastOrder", JSON.stringify(order));
    clearCart();
    router.push("/order-success");
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl mb-4">🛒</div>
            <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
            <a href="/shop" className="text-orange-500 hover:underline">← Continue Shopping</a>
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
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left — Shipping + Payment */}
            <div className="space-y-6">
              {/* Shipping Info */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-5">Shipping Information</h2>
                <div className="space-y-4">
                  {[
                    { key: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
                    { key: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
                    { key: "phone", label: "Phone Number", type: "tel", placeholder: "9876543210" },
                    { key: "address", label: "Street Address", type: "text", placeholder: "123, Main Street, Apt 4B" },
                  ].map(({ key, label, type, placeholder }) => (
                    <div key={key}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                      <input
                        type={type}
                        value={form[key]}
                        onChange={(e) => { setForm({ ...form, [key]: e.target.value }); setErrors({ ...errors, [key]: "" }); }}
                        placeholder={placeholder}
                        className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 ${errors[key] ? "border-red-400" : "border-gray-200"}`}
                      />
                      {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => { setForm({ ...form, city: e.target.value }); setErrors({ ...errors, city: "" }); }}
                        placeholder="Mumbai"
                        className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 ${errors.city ? "border-red-400" : "border-gray-200"}`}
                      />
                      {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                      <input
                        type="text"
                        value={form.pincode}
                        onChange={(e) => { setForm({ ...form, pincode: e.target.value }); setErrors({ ...errors, pincode: "" }); }}
                        placeholder="400001"
                        className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 ${errors.pincode ? "border-red-400" : "border-gray-200"}`}
                      />
                      {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mock Payment */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-5">Payment Details</h2>
                <div className="bg-gradient-to-br from-slate-800 to-slate-600 rounded-2xl p-5 mb-5 text-white">
                  <div className="flex justify-between items-start mb-8">
                    <div className="text-xs opacity-70 uppercase tracking-wider">Credit Card</div>
                    <div className="text-2xl font-bold">💳</div>
                  </div>
                  <div className="text-lg font-mono tracking-widest mb-4">
                    {card.number ? card.number.replace(/(\d{4})/g, "$1 ").trim() : "•••• •••• •••• ••••"}
                  </div>
                  <div className="flex justify-between text-sm">
                    <div>
                      <div className="opacity-60 text-xs">Card Holder</div>
                      <div>{card.holder || "YOUR NAME"}</div>
                    </div>
                    <div>
                      <div className="opacity-60 text-xs">Expires</div>
                      <div>{card.expiry || "MM/YY"}</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                    <input
                      type="text"
                      maxLength={16}
                      value={card.number}
                      onChange={(e) => setCard({ ...card, number: e.target.value.replace(/\D/g, "") })}
                      placeholder="1234 5678 9012 3456"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Card Holder Name</label>
                    <input
                      type="text"
                      value={card.holder}
                      onChange={(e) => setCard({ ...card, holder: e.target.value.toUpperCase() })}
                      placeholder="JOHN DOE"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expiry</label>
                      <input
                        type="text"
                        maxLength={5}
                        value={card.expiry}
                        onChange={(e) => {
                          let v = e.target.value.replace(/\D/g, "");
                          if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
                          setCard({ ...card, expiry: v });
                        }}
                        placeholder="MM/YY"
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                      <input
                        type="password"
                        maxLength={3}
                        value={card.cvv}
                        onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "") })}
                        placeholder="•••"
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Order Summary */}
            <div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-4">
                <h2 className="text-lg font-semibold text-gray-800 mb-5">Order Summary</h2>
                <div className="space-y-3 mb-5">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="relative w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" onError={(e) => { e.target.style.display = "none"; }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-800">₹{(item.price * item.qty).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Shipping</span>
                    <span className={subtotal >= 999 ? "text-green-600" : ""}>{subtotal >= 999 ? "FREE" : "₹99"}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg text-gray-900 pt-2 border-t">
                    <span>Total</span>
                    <span className="text-orange-500">₹{(subtotal >= 999 ? subtotal : subtotal + 99).toLocaleString()}</span>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-6 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-bold py-4 rounded-xl text-lg transition-all"
                >
                  {loading ? "Processing..." : "Place Order"}
                </button>
                <p className="text-center text-xs text-gray-400 mt-3">🔒 Your payment info is secure</p>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
