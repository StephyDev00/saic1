"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import AfricanBorder from "@/components/AfricanBorder";

export default function SuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div className="max-w-xl mx-auto px-6 py-20 text-center">
      <AfricanBorder />
      <div className="my-10">
        <div className="text-7xl mb-6">🎉</div>
        <h1 className="text-4xl font-bold text-ghana-brown mb-4">
          Order Confirmed!
        </h1>
        <p className="text-ghana-brown/70 text-lg mb-2">
          Thank you for shopping with Afrique Styles.
        </p>
        <p className="text-ghana-brown/50 text-sm mb-10">
          A confirmation email will be sent to you shortly. Your African print
          pieces are on their way!
        </p>
        <Link
          href="/products"
          className="inline-block bg-ghana-gold hover:bg-ghana-gold/80 text-ghana-brown font-bold px-8 py-4 rounded-full text-lg transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
      <AfricanBorder />
    </div>
  );
}
