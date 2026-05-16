import { Suspense } from "react";
import getDb from "@/lib/db";
import ProductGrid from "@/components/ProductGrid";
import CategoryTabs from "@/components/CategoryTabs";
import AfricanBorder from "@/components/AfricanBorder";
import type { Product } from "@/types";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const activeCategory = category || "All";

  const db = getDb();
  const products =
    activeCategory === "All"
      ? (db.prepare("SELECT * FROM products").all() as Product[])
      : (db
          .prepare("SELECT * FROM products WHERE category = ?")
          .all(activeCategory) as Product[]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-ghana-brown mb-2">
          Our Collection
        </h1>
        <AfricanBorder />
      </div>

      <Suspense fallback={null}>
        <CategoryTabs activeCategory={activeCategory} />
      </Suspense>

      <ProductGrid products={products} />
    </div>
  );
}
