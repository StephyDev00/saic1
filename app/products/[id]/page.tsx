"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";
import AfricanBorder from "@/components/AfricanBorder";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((r) => r.json())
      .then(setProduct);
  }, [id]);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-10 h-10 border-4 border-ghana-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  function handleAddToCart() {
    if (!product) return;
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <button
        onClick={() => router.back()}
        className="text-ghana-brown/60 hover:text-ghana-brown transition-colors mb-8 flex items-center gap-1 text-sm"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="rounded-xl overflow-hidden shadow-lg">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-sm font-semibold text-ghana-green uppercase tracking-wider mb-2">
            {product.category}
          </span>
          <h1 className="text-4xl font-bold text-ghana-brown mb-4">
            {product.name}
          </h1>
          <AfricanBorder />
          <p className="text-ghana-brown/70 text-base leading-relaxed my-6">
            {product.description}
          </p>
          <p className="text-3xl font-bold text-ghana-brown mb-8">
            ${(product.price / 100).toFixed(2)}
          </p>
          <button
            onClick={handleAddToCart}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-colors ${
              added
                ? "bg-ghana-green text-white"
                : "bg-ghana-gold hover:bg-ghana-gold/80 text-ghana-brown"
            }`}
          >
            {added ? "Added to Cart ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
