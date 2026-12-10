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
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-gold-500/30 bg-white transition hover:shadow-lg">
      {product.bestSeller && (
        <span className="absolute left-0 top-3 z-10 rounded-r-md bg-gold-500 px-3 py-1 font-display text-xs font-semibold text-forest-950">
          Best Seller
        </span>
      )}

      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative grid aspect-square place-items-center bg-cream-100">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width:1280px) 25vw, (min-width:640px) 33vw, 50vw"
              className="object-cover transition group-hover:scale-105"
            />
          ) : (
            <Nut size={56} className="text-forest-700/40" aria-hidden />
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <Link href={`/product/${product.slug}`}>
          <h3 className="line-clamp-2 font-body text-sm font-medium text-forest-950">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-forest-700">{product.weight}</p>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-semibold text-forest-950">
            {inr.format(product.price)}
          </span>
          <span className="text-xs text-forest-700/70 line-through">
            {inr.format(product.mrp)}
          </span>
          {discount > 0 && (
            <span className="text-xs font-semibold text-leaf-500">
              {discount}% off
            </span>
          )}
        </div>

        <button
          onClick={() => addItem(product.id)}
          disabled={!product.inStock}
          className="mt-3 flex items-center justify-center gap-2 rounded-xl border-2 border-gold-500 bg-forest-950 py-2 font-display text-sm font-semibold text-gold-300 transition hover:bg-forest-900 disabled:cursor-not-allowed disabled:border-forest-700/30 disabled:bg-cream-100 disabled:text-forest-700/60"
        >
          <ShoppingCart size={16} />
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </article>
  );
}