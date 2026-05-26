"use client";
import { useCart } from "@/context/CartContext";

export default function ToastContainer() {
  const { toasts } = useCart();
  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="bg-orange-500 text-white px-4 py-3 rounded-lg shadow-lg text-sm font-medium animate-slide-in max-w-xs"
        >
          ✓ {t.message}
        </div>
      ))}
    </div>
  );
}
