import type { ReactNode } from "react";
import {
  EXTRA_DISCOUNT_MIN,
  FREE_SHIPPING_MIN,
  type Totals,
} from "@/lib/pricing";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function nudge(subtotal: number): string | null {
  if (subtotal <= 0) return null;
  if (subtotal < FREE_SHIPPING_MIN)
    return `Add ${inr.format(FREE_SHIPPING_MIN - subtotal)} more for free shipping`;
  if (subtotal < EXTRA_DISCOUNT_MIN)
    return `Add ${inr.format(EXTRA_DISCOUNT_MIN - subtotal)} more for an extra 5% off`;
  return null;
}

export default function OrderSummary({
  totals,
  children,
}: {
  totals: Totals;
  children?: ReactNode;
}) {
  const hint = nudge(totals.subtotal);

  return (
    <aside className="h-fit rounded-2xl border border-gold-500/40 bg-cream-100 p-5 lg:sticky lg:top-28">
      <h2 className="font-display text-xl font-semibold text-forest-950">
        Order Summary
      </h2>

      <dl className="mt-4 space-y-3 text-sm text-forest-950">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd>{inr.format(totals.subtotal)}</dd>
        </div>
        {totals.extraDiscount > 0 && (
          <div className="flex justify-between text-leaf-500">
            <dt>Extra 5% off</dt>
            <dd>-{inr.format(totals.extraDiscount)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt>Shipping</dt>
          <dd>{totals.shipping === 0 ? "Free" : inr.format(totals.shipping)}</dd>
        </div>
        <div className="flex justify-between border-t border-gold-500/40 pt-3 text-base font-semibold">
          <dt>Total</dt>
          <dd>{inr.format(totals.total)}</dd>
        </div>
      </dl>

      {totals.savings > 0 && (
        <p className="mt-3 rounded-lg bg-leaf-500/10 px-3 py-2 text-sm font-medium text-leaf-500">
          You save {inr.format(totals.savings)} on this order
        </p>
      )}
      {hint && <p className="mt-3 text-xs text-forest-700">{hint}</p>}

      {children && <div className="mt-5">{children}</div>}
    </aside>
  );
}