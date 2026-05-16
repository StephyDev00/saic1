import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Afrique Styles — African Print Clothing",
  description:
    "Vibrant African print clothing inspired by West African tradition. Shop tops, pants, tunics, and accessories.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-ghana-cream">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="bg-ghana-brown text-ghana-cream/70 text-center py-6 text-sm mt-auto">
            © {new Date().getFullYear()} Afrique Styles. Celebrating African
            heritage through fashion.
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
