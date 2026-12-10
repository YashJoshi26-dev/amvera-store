import type { Metadata } from "next";
import CheckoutForm from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = { title: "Checkout | Amvera" };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 lg:px-8">
      <h1 className="mb-6 font-display text-3xl font-semibold text-forest-950">
        Checkout
      </h1>
      <CheckoutForm />
    </div>
  );
}