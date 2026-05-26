import "./globals.css";
import { Inter } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { AdminProvider } from "@/context/AdminContext";
import ToastContainer from "@/components/ui/Toast";

const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"] });

export const metadata = {
  title: "PawStore — Everything Your Pet Deserves",
  description: "Premium pet accessories for dogs, cats, birds, and fish. Free shipping on orders above ₹999.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🐾</text></svg>",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <AdminProvider>
          <CartProvider>
            {children}
            <ToastContainer />
          </CartProvider>
        </AdminProvider>
      </body>
    </html>
  );
}
