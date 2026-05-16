"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-ghana-gold/20 flex flex-col">
      <Link href={`/products/${product.id}`} className="block overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-semibold text-ghana-green uppercase tracking-wider mb-1">
          {product.category}
        </span>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-bold text-ghana-brown text-lg leading-snug hover:text-ghana-red transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-ghana-brown/70 text-sm mt-1 flex-1 line-clamp-2">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-ghana-brown">
            ${(product.price / 100).toFixed(2)}
          </span>
          <button
            onClick={() => addItem(product)}
            className="bg-ghana-gold hover:bg-ghana-gold/80 text-ghana-brown font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
