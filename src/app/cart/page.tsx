import type { Metadata } from "next";
import CartView from "@/components/cart/CartView";

export const metadata: Metadata = { title: "Your Cart | Amvera" };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 lg:px-8">
      <h1 className="mb-6 font-display text-3xl font-semibold text-forest-950">
        Shopping Cart
      </h1>
      <CartView />
    </div>
  );
}