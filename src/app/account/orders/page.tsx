import type { Metadata } from "next";
import MyOrders from "@/components/account/MyOrders";

export const metadata: Metadata = {
  title: "My Orders | Amvera",
  robots: { index: false },
};

export default function MyOrdersPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 font-display text-3xl font-semibold text-forest-950">
        My Orders
      </h1>
      <MyOrders />
    </div>
  );
}