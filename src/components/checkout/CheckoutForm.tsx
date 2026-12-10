"use client";

import { ChangeEvent, FormEvent, ReactNode, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/store/cart";
import { useCartLines } from "@/hooks/useCartLines";
import { checkoutSchema, type CheckoutInput } from "@/lib/validation";
import OrderSummary from "@/components/cart/OrderSummary";

type Errors = Partial<Record<keyof CheckoutInput, string>>;

const INITIAL: CheckoutInput = {
  name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  payment: "cod",
};

const INPUT =
  "w-full rounded-lg border border-gold-500/50 bg-white px-3 py-2.5 text-sm text-forest-950 outline-none focus:border-gold-500";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-forest-950">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function CheckoutForm() {
  const router = useRouter();
  const clear = useCart((s) => s.clear);
  const { purchasable, totals, hydrated } = useCartLines();

  const [form, setForm] = useState<CheckoutInput>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onChange =
    (key: keyof CheckoutInput, digitsOnly = false) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = digitsOnly ? e.target.value.replace(/\D/g, "") : e.target.value;
      setForm((f) => ({ ...f, [key]: value }));
    };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const parsed = checkoutSchema.safeParse(form);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof CheckoutInput;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setServerError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          items: purchasable.map((l) => ({ id: l.product.id, qty: l.qty })),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setServerError(data.error ?? "Could not place order. Please try again.");
        return;
      }

      clear();
      router.push(`/order-success?id=${encodeURIComponent(data.orderId)}`);
    } catch {
      setServerError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!hydrated) {
    return <div className="h-64 animate-pulse rounded-2xl bg-cream-100" />;
  }

  if (purchasable.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="font-display text-xl text-forest-950">Nothing to checkout</p>
        <Link href="/" className="mt-4 inline-block text-gold-500 underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-8 lg:grid-cols-[1fr_380px]"
    >
      <div className="space-y-6">
        <section className="rounded-2xl border border-gold-500/30 bg-white p-5">
          <h2 className="mb-4 font-display text-xl font-semibold text-forest-950">
            Delivery Details
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="name" label="Full name" error={errors.name}>
              <input id="name" autoComplete="name" value={form.name} onChange={onChange("name")} className={INPUT} aria-describedby="name-error" />
            </Field>
            <Field id="phone" label="Mobile number" error={errors.phone}>
              <input id="phone" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" value={form.phone} onChange={onChange("phone", true)} className={INPUT} aria-describedby="phone-error" />
            </Field>
            <div className="sm:col-span-2">
              <Field id="email" label="Email" error={errors.email}>
                <input id="email" type="email" autoComplete="email" value={form.email} onChange={onChange("email")} className={INPUT} aria-describedby="email-error" />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field id="address" label="Address" error={errors.address}>
                <textarea id="address" rows={3} autoComplete="street-address" value={form.address} onChange={onChange("address")} className={INPUT} aria-describedby="address-error" />
              </Field>
            </div>
            <Field id="city" label="City" error={errors.city}>
              <input id="city" autoComplete="address-level2" value={form.city} onChange={onChange("city")} className={INPUT} aria-describedby="city-error" />
            </Field>
            <Field id="state" label="State" error={errors.state}>
              <input id="state" autoComplete="address-level1" value={form.state} onChange={onChange("state")} className={INPUT} aria-describedby="state-error" />
            </Field>
            <Field id="pincode" label="Pincode" error={errors.pincode}>
              <input id="pincode" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={form.pincode} onChange={onChange("pincode", true)} className={INPUT} aria-describedby="pincode-error" />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-gold-500/30 bg-white p-5">
          <h2 className="mb-4 font-display text-xl font-semibold text-forest-950">
            Payment
          </h2>
          <div className="space-y-3 text-sm">
            <label className="flex items-center gap-3">
              <input
                type="radio"
                name="payment"
                checked={form.payment === "cod"}
                onChange={() => setForm((f) => ({ ...f, payment: "cod" }))}
              />
              Cash on Delivery
            </label>
            <label className="flex items-center gap-3 opacity-50">
              <input type="radio" name="payment" disabled />
              UPI / Card / Netbanking (coming soon)
            </label>
          </div>
        </section>
      </div>

      <OrderSummary totals={totals}>
        {serverError && (
          <p role="alert" className="mb-3 text-sm text-red-600">
            {serverError}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl border-2 border-gold-500 bg-gold-gradient py-3 font-display font-semibold text-forest-950 shadow-[3px_3px_0_0_rgba(0,0,0,0.35)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Placing order..." : "Place Order"}
        </button>
      </OrderSummary>
    </form>
  );
}