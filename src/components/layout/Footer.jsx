import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-xl mb-3">
              <span>🐾</span><span>PawStore</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Everything your pet deserves — premium accessories delivered to your door.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-orange-400 transition-colors">Home</Link></li>
              <li><Link href="/shop" className="hover:text-orange-400 transition-colors">Shop</Link></li>
              <li><Link href="/shop?category=dog" className="hover:text-orange-400 transition-colors">Dog Accessories</Link></li>
              <li><Link href="/shop?category=cat" className="hover:text-orange-400 transition-colors">Cat Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>📧 admin@petstore.com</li>
              <li>📞 +91 98765 43210</li>
              <li>🕐 Mon–Sat: 9am – 6pm</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} PawStore. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
