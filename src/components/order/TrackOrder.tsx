"use client";

import { FormEvent, useState } from "react";
import type { OrderView } from "@/types/order";
import OrderCard from "./OrderCard";

const INPUT =
  "w-full rounded-lg border border-gold-500/50 bg-white px-3 py-2.5 text-sm text-forest-950 outline-none focus:border-gold-500";

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<OrderView | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const res = await fetch("/api/orders/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: orderId.trim(), phone }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not find your order");
        return;
      }
      setOrder(data.order as OrderView);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={onSubmit}
        className="grid gap-4 rounded-2xl border border-gold-500/30 bg-white p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
      >
        <div>
          <label htmlFor="orderId" className="mb-1 block text-sm font-medium text-forest-950">
            Order ID
          </label>
          <input
            id="orderId"
            placeholder="AMV-XXXXXXXXXX"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            required
            className={INPUT}
          />
        </div>
        <div>
          <label htmlFor="trackPhone" className="mb-1 block text-sm font-medium text-forest-950">
            Mobile number
          </label>
          <input
            id="trackPhone"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
            required
            className={INPUT}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl border-2 border-gold-500 bg-gold-gradient px-6 py-2.5 font-display font-semibold text-forest-950 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Checking..." : "Track"}
        </button>
      </form>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
      {order && <OrderCard order={order} />}
    </div>
  );
}