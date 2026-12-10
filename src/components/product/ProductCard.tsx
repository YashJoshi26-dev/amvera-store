
"use client";

import Image from "next/image";
import Link from "next/link";
import { Nut, ShoppingCart } from "lucide-react";
import { useCart } from "@/store/cart";
import type { Product } from "@/types/product";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((s) => s.addItem);

  const discount = product.mrp > 0
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-gold-500/25 bg-white transition hover:shadow-lg sm:rounded-2xl">
      {product.bestSeller && (
        <span className="absolute left-0 top-2 z-10 rounded-r-md bg-gold-500 px-2 py-1 font-display text-[10px] font-semibold text-forest-950 sm:top-3 sm:px-3 sm:text-xs">
          Best Seller
        </span>
      )}

      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-cream-100">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width:1280px) 25vw, (min-width:640px) 33vw, 50vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="grid h-full place-items-center">
              <Nut size={48} className="text-forest-700/40" aria-hidden />
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-2.5 sm:gap-2 sm:p-4">
        <Link href={`/product/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-[38px] font-body text-xs font-medium leading-snug text-forest-950 sm:min-h-[42px] sm:text-sm">
            {product.name}
          </h3>
        </Link>

        <p className="text-xs text-forest-700">{product.weight}</p>

        <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-base font-bold text-forest-950 sm:text-xl">
            {inr.format(product.price)}
          </span>

          <span className="text-[10px] text-forest-700/70 line-through sm:text-xs">
            {inr.format(product.mrp)}
          </span>

          {discount > 0 && (
            <span className="text-[10px] font-semibold text-leaf-500 sm:text-xs">
              {discount}% off
            </span>
          )}
        </div>

        <button
          onClick={() => addItem(product.id)}
          disabled={!product.inStock}
          className="mt-auto flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-gold-500 bg-forest-950 px-2 py-2 font-display text-[11px] font-semibold text-gold-300 transition hover:bg-forest-900 disabled:cursor-not-allowed disabled:border-forest-700/30 disabled:bg-cream-100 disabled:text-forest-700/60 sm:mt-3 sm:min-h-11 sm:gap-2 sm:rounded-xl sm:border-2 sm:text-sm"
        >
          <ShoppingCart size={15} className="shrink-0" />
          <span className="whitespace-nowrap">
            {product.inStock ? "Add to Cart" : "Out of Stock"}
          </span>
        </button>
      </div>
    </article>
  );
}
