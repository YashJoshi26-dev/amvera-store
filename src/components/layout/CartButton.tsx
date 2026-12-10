"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/userHydrated";

export default function CartButton() {
  const hydrated = useHydrated();
  const count = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));
  const shown = hydrated ? count : 0;

  return (
    <Link
      href="/cart"
      className="relative flex items-center gap-2 rounded-xl border-2 border-gold-500 bg-gold-gradient px-4 py-2 font-display text-sm font-semibold text-forest-950 shadow-[3px_3px_0_0_rgba(0,0,0,0.35)] transition hover:brightness-105"
    >
      <ShoppingCart size={20} />
      <span className="hidden sm:inline">Cart</span>
      {shown > 0 && (
        <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-red-600 px-1 text-[11px] font-bold text-white">
          {shown}
        </span>
      )}
    </Link>
  );
}