"use client";

import { useCart } from "@/context/CartContext";
import type { CartItem as CartItemType } from "@/types";

export default function CartItem({ item }: { item: CartItemType }) {
  const { removeItem, updateQuantity } = useCart();

  return (
    <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm border border-ghana-gold/20">
      <img
        src={item.image_url}
        alt={item.name}
        className="w-20 h-24 object-cover rounded-lg flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-ghana-brown truncate">{item.name}</h3>
        <p className="text-ghana-brown/70 text-sm mt-0.5">
          ${(item.price / 100).toFixed(2)} each
        </p>
        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="w-7 h-7 rounded-full border-2 border-ghana-gold text-ghana-brown font-bold hover:bg-ghana-gold/20 transition-colors flex items-center justify-center"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold text-ghana-brown">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-7 h-7 rounded-full border-2 border-ghana-gold text-ghana-brown font-bold hover:bg-ghana-gold/20 transition-colors flex items-center justify-center"
          >
            +
          </button>
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="font-bold text-ghana-brown text-lg">
          ${((item.price * item.quantity) / 100).toFixed(2)}
        </p>
        <button
          onClick={() => removeItem(item.id)}
          className="text-ghana-red hover:text-ghana-red/70 text-sm mt-2 transition-colors"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
