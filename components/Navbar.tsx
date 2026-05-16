"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import AfricanBorder from "./AfricanBorder";

export default function Navbar() {
  const { count } = useCart();

  return (
    <header>
      <AfricanBorder />
      <nav className="bg-ghana-brown text-ghana-cream px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold tracking-wide text-ghana-gold hover:text-ghana-gold/80 transition-colors"
        >
          Afrique Styles
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/products"
            className="text-ghana-cream hover:text-ghana-gold transition-colors font-medium"
          >
            Shop
          </Link>
          <Link
            href="/cart"
            className="relative flex items-center gap-1 text-ghana-cream hover:text-ghana-gold transition-colors font-medium"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <span>Cart</span>
            {count > 0 && (
              <span className="absolute -top-2 -right-3 bg-ghana-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </Link>
        </div>
      </nav>
      <AfricanBorder />
    </header>
  );
}
