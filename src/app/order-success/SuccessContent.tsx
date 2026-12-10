"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

export default function SuccessContent() {
  const id = useSearchParams().get("id");

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <CheckCircle2 size={64} className="mx-auto text-leaf-500" aria-hidden />
      <h1 className="mt-4 font-display text-3xl font-semibold text-forest-950">
        Order Placed!
      </h1>
      {id && (
        <p className="mt-2 text-forest-700">
          Order ID: <span className="font-semibold text-forest-950">{id}</span>
        </p>
      )}
      <p className="mt-2 text-sm text-forest-700">
        Delivery in 5-7 days. Order details aapke email par bheje jayenge.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-xl border-2 border-gold-500 bg-gold-gradient px-6 py-2.5 font-display text-sm font-semibold text-forest-950"
      >
        Continue Shopping
      </Link>
    </div>
  );
}