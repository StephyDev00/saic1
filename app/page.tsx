import Link from "next/link";
import getDb from "@/lib/db";
import ProductGrid from "@/components/ProductGrid";
import AfricanBorder from "@/components/AfricanBorder";
import type { Product } from "@/types";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const db = getDb();
  const featured = db
    .prepare("SELECT * FROM products LIMIT 4")
    .all() as Product[];

  return (
    <div>
      {/* Hero */}
      <section className="bg-ghana-brown text-ghana-cream py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute border-2 border-ghana-gold rounded-full"
              style={{
                width: `${(i + 1) * 120}px`,
                height: `${(i + 1) * 120}px`,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />
          ))}
        </div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-ghana-gold font-semibold tracking-widest uppercase text-sm mb-4">
            Inspired by Ghana · Made with Love
          </p>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Wear the <span className="text-ghana-gold">Spirit</span> of Africa
          </h1>
          <p className="text-ghana-cream/80 text-lg mb-8">
            Discover vibrant African print clothing that celebrates West African
            tradition, culture, and craftsmanship.
          </p>
          <Link
            href="/products"
            className="inline-block bg-ghana-gold hover:bg-ghana-gold/80 text-ghana-brown font-bold px-8 py-4 rounded-full text-lg transition-colors"
          >
            Shop the Collection
          </Link>
        </div>
      </section>

      <AfricanBorder />

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-ghana-brown">
            Featured Pieces
          </h2>
          <p className="text-ghana-brown/60 mt-2">
            Hand-picked styles from our collection
          </p>
        </div>
        <ProductGrid products={featured} />
        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-block border-2 border-ghana-gold text-ghana-brown hover:bg-ghana-gold font-semibold px-8 py-3 rounded-full transition-colors"
          >
            View All Products
          </Link>
        </div>
      </section>

      <AfricanBorder />

      {/* Value Props */}
      <section className="bg-ghana-brown/5 py-16 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            {
              icon: "🌍",
              title: "African Heritage",
              desc: "Every piece honours West African textile traditions passed down through generations.",
            },
            {
              icon: "🎨",
              title: "Bold Prints",
              desc: "Rich, vibrant patterns that tell stories of culture, identity, and pride.",
            },
            {
              icon: "✨",
              title: "Quality Craftsmanship",
              desc: "Carefully made to ensure you look and feel your best in every setting.",
            },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="p-6">
              <div className="text-4xl mb-3">{icon}</div>
              <h3 className="font-bold text-ghana-brown text-xl mb-2">
                {title}
              </h3>
              <p className="text-ghana-brown/60 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
