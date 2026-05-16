"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/CartItem";
import AfricanBorder from "@/components/AfricanBorder";

export default function CartPage() {
  const { items, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="text-3xl font-bold text-ghana-brown mb-4">
          Your cart is empty
        </h1>
        <p className="text-ghana-brown/60 mb-8">
          Explore our collection and add some pieces you love.
        </p>
        <Link
          href="/products"
          className="inline-block bg-ghana-gold hover:bg-ghana-gold/80 text-ghana-brown font-bold px-8 py-3 rounded-full transition-colors"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-ghana-brown mb-2">Your Cart</h1>
      <AfricanBorder />

      <div className="mt-8 flex flex-col gap-4">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-ghana-gold/20">
        <div className="flex justify-between items-center mb-4">
          <span className="text-ghana-brown/70">Subtotal</span>
          <span className="font-bold text-ghana-brown text-xl">
            ${(total / 100).toFixed(2)}
          </span>
        </div>
        <AfricanBorder />
        <div className="flex justify-between items-center mt-4 mb-6">
          <span className="text-ghana-brown font-semibold text-lg">Total</span>
          <span className="font-bold text-ghana-brown text-2xl">
            ${(total / 100).toFixed(2)}
          </span>
        </div>

        <Link
          href="/checkout"
          className="block w-full bg-ghana-gold hover:bg-ghana-gold/80 text-ghana-brown font-bold py-4 rounded-xl text-lg transition-colors text-center"
        >
          Proceed to Checkout
        </Link>

        <button
          onClick={clearCart}
          className="w-full mt-3 text-ghana-brown/50 hover:text-ghana-red text-sm transition-colors"
        >
          Clear cart
        </button>
      </div>
    </div>
  );
}
