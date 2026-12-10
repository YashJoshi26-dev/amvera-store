"use client";

import Link from "next/link";
import { Minus, Nut, Plus, Trash2 } from "lucide-react";
import { MAX_QTY, useCart } from "@/store/cart";
import { useCartLines } from "@/hooks/useCartLines";
import OrderSummary from "./OrderSummary";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function CartView() {
  const { lines, purchasable, totals, hydrated, failed } = useCartLines();
  const setQty = useCart((s) => s.setQty);
  const removeItem = useCart((s) => s.removeItem);

  if (!hydrated) {
    return <div className="h-64 animate-pulse rounded-2xl bg-cream-100" />;
  }

  if (failed) {
    return (
      <p role="alert" className="py-20 text-center text-forest-700">
        Could not load your cart. Please refresh the page.
      </p>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="py-20 text-center">
        <Nut size={56} className="mx-auto text-forest-700/30" aria-hidden />
        <p className="mt-4 font-display text-xl text-forest-950">
          Your cart is empty
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-xl border-2 border-gold-500 bg-gold-gradient px-6 py-2.5 font-display text-sm font-semibold text-forest-950"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <ul className="space-y-4">
        {lines.map(({ product, qty }) => (
          <li
            key={product.id}
            className="flex gap-4 rounded-2xl border border-gold-500/30 bg-white p-4"
          >
            <Link
              href={`/product/${product.slug}`}
              className="grid h-24 w-24 shrink-0 place-items-center rounded-xl bg-cream-100"
            >
              <Nut size={32} className="text-forest-700/40" aria-hidden />
            </Link>

            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div>
                <Link href={`/product/${product.slug}`}>
                  <h3 className="line-clamp-2 text-sm font-medium text-forest-950">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-xs text-forest-700">{product.weight}</p>
                {!product.inStock && (
                  <p className="mt-1 text-xs font-semibold text-red-600">
                    Out of stock. Remove to continue.
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center rounded-lg border-2 border-gold-500/60">
                  <button
                    onClick={() => setQty(product.id, qty - 1)}
                    disabled={qty === 1}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="grid h-8 w-8 place-items-center disabled:opacity-40"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                  <button
                    onClick={() => setQty(product.id, qty + 1)}
                    disabled={qty === MAX_QTY}
                    aria-label={`Increase quantity of ${product.name}`}
                    className="grid h-8 w-8 place-items-center disabled:opacity-40"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-semibold text-forest-950">
                    {inr.format(product.price * qty)}
                  </span>
                  <button
                    onClick={() => removeItem(product.id)}
                    aria-label={`Remove ${product.name}`}
                    className="text-forest-700 hover:text-red-600"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <OrderSummary totals={totals}>
        {purchasable.length > 0 ? (
          <Link
            href="/checkout"
            className="block rounded-xl border-2 border-gold-500 bg-gold-gradient py-3 text-center font-display font-semibold text-forest-950 shadow-[3px_3px_0_0_rgba(0,0,0,0.35)] transition hover:brightness-105"
          >
            Proceed to Checkout
          </Link>
        ) : (
          <button
            disabled
            className="w-full cursor-not-allowed rounded-xl bg-cream-50 py-3 font-display font-semibold text-forest-700/60"
          >
            No items available
          </button>
        )}
      </OrderSummary>
    </div>
  );
}