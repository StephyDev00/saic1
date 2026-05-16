"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import AfricanBorder from "@/components/AfricanBorder";

type Fields = {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
};

const EMPTY: Fields = {
  fullName: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
  country: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
};

export default function CheckoutPage() {
  const { items, total } = useCart();
  const router = useRouter();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [placing, setPlacing] = useState(false);

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-6 py-20 text-center">
        <p className="text-ghana-brown/60 mb-6">Your cart is empty.</p>
        <Link
          href="/products"
          className="inline-block bg-ghana-gold text-ghana-brown font-bold px-8 py-3 rounded-full"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  function validate(): boolean {
    const e: Partial<Fields> = {};
    if (!fields.fullName.trim()) e.fullName = "Required";
    if (!fields.email.trim() || !fields.email.includes("@"))
      e.email = "Valid email required";
    if (!fields.address.trim()) e.address = "Required";
    if (!fields.city.trim()) e.city = "Required";
    if (!fields.postalCode.trim()) e.postalCode = "Required";
    if (!fields.country.trim()) e.country = "Required";
    if (fields.cardNumber.replace(/\s/g, "").length < 16)
      e.cardNumber = "Enter a 16-digit card number";
    if (!/^\d{2}\/\d{2}$/.test(fields.expiry))
      e.expiry = "Format: MM/YY";
    if (fields.cvv.length < 3) e.cvv = "3 or 4 digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function set(key: keyof Fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function formatCard(value: string) {
    return value
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  }

  function formatExpiry(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setPlacing(true);
    setTimeout(() => router.push("/checkout/success"), 1200);
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-ghana-brown mb-2">Checkout</h1>
      <AfricanBorder />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Left — form fields */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Shipping */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-ghana-gold/20">
            <h2 className="text-xl font-bold text-ghana-brown mb-5">
              Shipping Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="Full Name"
                value={fields.fullName}
                error={errors.fullName}
                onChange={(v) => set("fullName", v)}
                placeholder="Abena Mensah"
              />
              <Field
                label="Email"
                type="email"
                value={fields.email}
                error={errors.email}
                onChange={(v) => set("email", v)}
                placeholder="abena@example.com"
              />
              <div className="sm:col-span-2">
                <Field
                  label="Street Address"
                  value={fields.address}
                  error={errors.address}
                  onChange={(v) => set("address", v)}
                  placeholder="123 Accra Road"
                />
              </div>
              <Field
                label="City"
                value={fields.city}
                error={errors.city}
                onChange={(v) => set("city", v)}
                placeholder="Accra"
              />
              <Field
                label="Postal Code"
                value={fields.postalCode}
                error={errors.postalCode}
                onChange={(v) => set("postalCode", v)}
                placeholder="GA-123"
              />
              <div className="sm:col-span-2">
                <Field
                  label="Country"
                  value={fields.country}
                  error={errors.country}
                  onChange={(v) => set("country", v)}
                  placeholder="Ghana"
                />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-ghana-gold/20">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-ghana-brown">
                Payment Details
              </h2>
              <span className="text-xs bg-ghana-gold/20 text-ghana-brown font-semibold px-3 py-1 rounded-full">
                Mock — no real charge
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Field
                  label="Card Number"
                  value={fields.cardNumber}
                  error={errors.cardNumber}
                  onChange={(v) => set("cardNumber", formatCard(v))}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                />
              </div>
              <Field
                label="Expiry Date"
                value={fields.expiry}
                error={errors.expiry}
                onChange={(v) => set("expiry", formatExpiry(v))}
                placeholder="MM/YY"
                maxLength={5}
              />
              <Field
                label="CVV"
                value={fields.cvv}
                error={errors.cvv}
                onChange={(v) => set("cvv", v.replace(/\D/g, "").slice(0, 4))}
                placeholder="123"
                maxLength={4}
              />
            </div>
          </div>
        </div>

        {/* Right — order summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-ghana-gold/20 sticky top-6">
            <h2 className="text-xl font-bold text-ghana-brown mb-4">
              Order Summary
            </h2>
            <AfricanBorder />
            <ul className="mt-4 flex flex-col gap-3 mb-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between text-sm text-ghana-brown/80"
                >
                  <span className="truncate mr-2">
                    {item.name}{" "}
                    <span className="text-ghana-brown/50">×{item.quantity}</span>
                  </span>
                  <span className="font-semibold whitespace-nowrap">
                    ${((item.price * item.quantity) / 100).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <AfricanBorder />
            <div className="flex justify-between items-center mt-4 mb-6">
              <span className="font-bold text-ghana-brown">Total</span>
              <span className="font-bold text-ghana-brown text-xl">
                ${(total / 100).toFixed(2)}
              </span>
            </div>

            <button
              type="submit"
              disabled={placing}
              className="w-full bg-ghana-gold hover:bg-ghana-gold/80 disabled:opacity-60 text-ghana-brown font-bold py-4 rounded-xl text-lg transition-colors"
            >
              {placing ? "Placing Order…" : "Place Order"}
            </button>
            <Link
              href="/cart"
              className="block text-center text-ghana-brown/50 hover:text-ghana-brown text-sm mt-3 transition-colors"
            >
              ← Back to Cart
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  error,
  onChange,
  placeholder,
  type = "text",
  maxLength,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  maxLength?: number;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-ghana-brown mb-1">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`w-full border-2 rounded-lg px-4 py-2.5 text-ghana-brown placeholder-ghana-brown/30 outline-none transition-colors focus:border-ghana-gold ${
          error ? "border-ghana-red" : "border-ghana-gold/30"
        }`}
      />
      {error && (
        <p className="text-ghana-red text-xs mt-1">{error}</p>
      )}
    </div>
  );
}
