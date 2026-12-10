
"use client";

import { useMemo, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import ProductCard from "./ProductCard";
import type { Product } from "@/types/product";

type SortKey = "featured" | "price-asc" | "price-desc" | "discount";
type PriceKey = "all" | "u500" | "500-1000" | "o1000";

const SORTS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "discount", label: "Discount" },
];

const PRICES: {
  value: PriceKey;
  label: string;
  test: (p: number) => boolean;
}[] = [
  { value: "all", label: "All", test: () => true },
  { value: "u500", label: "Under ₹500", test: (p) => p < 500 },
  {
    value: "500-1000",
    label: "₹500 – ₹1000",
    test: (p) => p >= 500 && p <= 1000,
  },
  { value: "o1000", label: "Above ₹1000", test: (p) => p > 1000 },
];

const discountOf = (p: Product) => (p.mrp - p.price) / p.mrp;

export default function ProductListing({
  title,
  products,
}: {
  title: string;
  products: Product[];
}) {
  const [sort, setSort] = useState<SortKey>("featured");
  const [price, setPrice] = useState<PriceKey>("all");
  const [showFilter, setShowFilter] = useState(false);

  const visible = useMemo(() => {
    const test = PRICES.find((p) => p.value === price)!.test;
    const list = products.filter((p) => test(p.price));

    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "discount":
        return [...list].sort((a, b) => discountOf(b) - discountOf(a));
      default:
        return list;
    }
  }, [products, sort, price]);

  return (
    <section className="mt-5 min-w-0 sm:mt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-xl font-semibold leading-tight text-forest-950 sm:text-3xl">
          {title}
        </h2>

        <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-3">
          <button
            onClick={() => setShowFilter((s) => !s)}
            aria-expanded={showFilter}
            className="flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-gold-500/50 px-3 text-xs font-medium text-forest-950 hover:bg-cream-100 sm:text-sm"
          >
            <SlidersHorizontal size={16} />
            Filter
          </button>

          <label className="flex min-w-0 flex-1 items-center gap-2 sm:flex-initial">
            <span className="hidden text-forest-700 sm:inline">Sort by:</span>
            <span className="relative block min-w-0 flex-1 sm:flex-initial">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="h-10 w-full appearance-none rounded-lg border border-gold-500/50 bg-cream-50 py-2 pl-3 pr-8 text-sm font-medium text-forest-950 outline-none focus:border-gold-500 sm:min-w-[150px]"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              />
            </span>
          </label>
        </div>
      </div>

      {showFilter && (
        <div className="mt-3 flex flex-wrap gap-2 rounded-xl border border-gold-500/30 bg-cream-100 p-3 sm:p-4">
          {PRICES.map((p) => (
            <button
              key={p.value}
              onClick={() => setPrice(p.value)}
              aria-pressed={price === p.value}
              className={`rounded-full border px-3 py-2 text-xs transition sm:text-sm ${
                price === p.value
                  ? "border-forest-950 bg-forest-950 text-gold-300"
                  : "border-gold-500/50 text-forest-950 hover:bg-cream-50"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="mt-10 text-center text-forest-700">
          No products found for this filter.
        </p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
          {visible.map((p) => (
            <li key={p.id} className="min-w-0">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
