"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/store/auth";
import type { OrderView } from "@/types/order";
import OrderCard from "@/components/order/OrderCard";

type State = { orders: OrderView[] | null; error: string };

export default function MyOrders() {
  const router = useRouter();
  const status = useAuth((s) => s.status);
  const [state, setState] = useState<State>({ orders: null, error: "" });

  useEffect(() => {
    if (status === "guest") router.replace("/login");
  }, [status, router]);

  useEffect(() => {
    if (status !== "authed") return;
    const controller = new AbortController();

    fetch("/api/orders/mine", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Orders API ${res.status}`);
        return res.json() as Promise<{ orders: OrderView[] }>;
      })
      .then(({ orders }) => setState({ orders, error: "" }))
      .catch(() => {
        if (controller.signal.aborted) return;
        setState({ orders: [], error: "Could not load your orders. Please refresh." });
      });

    return () => controller.abort();
  }, [status]);

  if (status !== "authed" || state.orders === null) {
    return <div className="h-48 animate-pulse rounded-2xl bg-cream-100" />;
  }

  if (state.error) {
    return (
      <p role="alert" className="py-16 text-center text-forest-700">
        {state.error}
      </p>
    );
  }

  if (state.orders.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="font-display text-xl text-forest-950">No orders yet</p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-xl border-2 border-gold-500 bg-gold-gradient px-6 py-2.5 font-display text-sm font-semibold text-forest-950"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {state.orders.map((o) => (
        <li key={o.orderId}>
          <OrderCard order={o} />
        </li>
      ))}
    </ul>
  );
}