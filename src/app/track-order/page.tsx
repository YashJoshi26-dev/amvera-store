import type { Metadata } from "next";
import TrackOrder from "@/components/order/TrackOrder";

export const metadata: Metadata = {
  title: "Track Your Order | Amvera",
  robots: { index: false },
};

export default function TrackOrderPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 font-display text-3xl font-semibold text-forest-950">
        Track Your Order
      </h1>
      <TrackOrder />
    </div>
  );
}