"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "@/store/cart";

const MAX_QTY = 10;

export default function AddToCart({
  productId,
  inStock,
}: {
  productId: string;
  inStock: boolean;
}) {
  const router = useRouter();
  const addItem = useCart((s) => s.addItem);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(productId, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addItem(productId, qty);
    router.push("/cart");
  };

  if (!inStock) {
    return (
      <button
        disabled
        className="w-full cursor-not-allowed rounded-xl border-2 border-forest-700/30 bg-cream-100 py-3 font-display font-semibold text-forest-700/60"
      >
        Out of Stock
      </button>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <span className="font-display text-sm font-semibold text-forest-950">
          Quantity
        </span>
        <div className="flex items-center rounded-xl border-2 border-gold-500/60">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty === 1}
            aria-label="Decrease quantity"
            className="grid h-10 w-10 place-items-center text-forest-950 disabled:opacity-40"
          >
            <Minus size={16} />
          </button>
          <span className="w-10 text-center font-semibold" aria-live="polite">
            {qty}
          </span>
          <button
            onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
            disabled={qty === MAX_QTY}
            aria-label="Increase quantity"
            className="grid h-10 w-10 place-items-center text-forest-950 disabled:opacity-40"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={handleAdd}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-gold-500 bg-forest-950 py-3 font-display font-semibold text-gold-300 transition hover:bg-forest-900"
        >
          <ShoppingCart size={18} />
          {added ? "Added ✓" : "Add to Cart"}
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-1 rounded-xl border-2 border-gold-500 bg-gold-gradient py-3 font-display font-semibold text-forest-950 shadow-[3px_3px_0_0_rgba(0,0,0,0.35)] transition hover:brightness-105"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}