"use client";

import { useRouter, useSearchParams } from "next/navigation";

const CATEGORIES = ["All", "Tops", "Pants", "Tunics", "Others"];

export default function CategoryTabs({
  activeCategory,
}: {
  activeCategory: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleSelect(cat: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    router.push(`/products?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {CATEGORIES.map((cat) => {
        const active = cat === activeCategory || (cat === "All" && activeCategory === "All");
        return (
          <button
            key={cat}
            onClick={() => handleSelect(cat)}
            className={`px-5 py-2 rounded-full font-semibold text-sm border-2 transition-colors ${
              active
                ? "bg-ghana-gold border-ghana-gold text-ghana-brown"
                : "bg-transparent border-ghana-gold text-ghana-brown hover:bg-ghana-gold/20"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
