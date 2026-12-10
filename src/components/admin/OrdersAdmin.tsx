"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { adminFetch } from "@/lib/adminApi";
import { STATUS } from "@/components/order/OrderCard";
import type { AdminOrder, OrderStatus } from "@/types/order";

type Filter = OrderStatus | "all";
type Target = Exclude<OrderStatus, "placed">;
type OrdersResponse = {
  orders: AdminOrder[];
  total: number;
  page: number;
  pages: number;
};

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "placed", label: "Placed" },
  { value: "confirmed", label: "Confirmed" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

const ACTIONS: Record<OrderStatus, { to: Target; label: string; danger?: boolean }[]> = {
  placed: [
    { to: "confirmed", label: "Confirm" },
    { to: "cancelled", label: "Cancel", danger: true },
  ],
  confirmed: [
    { to: "shipped", label: "Mark shipped" },
    { to: "cancelled", label: "Cancel", danger: true },
  ],
  shipped: [{ to: "delivered", label: "Mark delivered" }],
  delivered: [],
  cancelled: [],
};

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
});

export default function OrdersAdmin() {
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<OrdersResponse | null>(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");
  const [openId, setOpenId] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const qs = new URLSearchParams({ page: String(page), limit: "20" });
    if (filter !== "all") qs.set("status", filter);

    adminFetch<OrdersResponse>(`/api/admin/orders?${qs}`, {
      signal: controller.signal,
      cache: "no-store",
    })
      .then((d) => {
        setData(d);
        setError("");
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Could not load orders");
      });

    return () => controller.abort();
  }, [filter, page]);

  const changeFilter = (value: Filter) => {
    setFilter(value);
    setPage(1);
    setData(null);
    setOpenId("");
  };

  const move = async (orderId: string, to: Target) => {
    if (to === "cancelled" && !window.confirm(`Cancel order ${orderId}?`)) return;

    setBusyId(orderId);
    setError("");
    try {
      const { order } = await adminFetch<{ order: AdminOrder }>(
        `/api/admin/orders/${orderId}/status`,
        { method: "PATCH", body: JSON.stringify({ status: to }) }
      );
      setData((d) =>
        d && { ...d, orders: d.orders.map((o) => (o.orderId === orderId ? order : o)) }
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update order");
    } finally {
      setBusyId("");
    }
  };

  return (
    <section>
      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Order status">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            role="tab"
            aria-selected={filter === f.value}
            onClick={() => changeFilter(f.value)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              filter === f.value
                ? "border-forest-950 bg-forest-950 text-gold-300"
                : "border-gold-500/50 text-forest-950 hover:bg-cream-100"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {!data && !error && <div className="h-48 animate-pulse rounded-2xl bg-cream-100" />}

      {data && data.orders.length === 0 && (
        <p className="py-16 text-center text-forest-700">No orders found.</p>
      )}

      {data && data.orders.length > 0 && (
        <>
          <ul className="space-y-3">
            {data.orders.map((o) => {
              const meta = STATUS[o.status];
              const open = openId === o.orderId;
              const busy = busyId === o.orderId;

              return (
                <li key={o.orderId} className="rounded-2xl border border-gold-500/30 bg-white">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3 p-4">
                    <button
                      onClick={() => setOpenId(open ? "" : o.orderId)}
                      aria-expanded={open}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <ChevronDown
                        size={16}
                        className={`shrink-0 transition ${open ? "rotate-180" : ""}`}
                      />
                      <span className="min-w-0">
                        <span className="block font-display font-semibold text-forest-950">
                          {o.orderId}
                        </span>
                        <span className="block truncate text-xs text-forest-700">
                          {dateFmt.format(new Date(o.createdAt))} · {o.customer.name} ·{" "}
                          {o.customer.phone}
                        </span>
                      </span>
                    </button>

                    <span className="font-semibold text-forest-950">
                      {inr.format(o.totals.total)}
                    </span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${meta.className}`}>
                      {meta.label}
                    </span>

                    <div className="flex gap-2">
                      {ACTIONS[o.status].map((a) => (
                        <button
                          key={a.to}
                          disabled={busy}
                          onClick={() => move(o.orderId, a.to)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                            a.danger
                              ? "border-red-300 text-red-700 hover:bg-red-50"
                              : "border-gold-500 bg-forest-950 text-gold-300 hover:bg-forest-900"
                          }`}
                        >
                          {a.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {open && (
                    <div className="grid gap-4 border-t border-gold-500/20 p-4 text-sm md:grid-cols-2">
                      <div>
                        <p className="mb-2 font-semibold text-forest-950">Items</p>
                        <ul className="space-y-1">
                          {o.items.map((i, idx) => (
                            <li key={`${i.name}-${idx}`} className="flex justify-between gap-3">
                              <span>
                                {i.name} <span className="text-forest-700">({i.weight}) × {i.qty}</span>
                              </span>
                              <span>{inr.format(i.price * i.qty)}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-2 text-xs text-forest-700">
                          Shipping {o.totals.shipping === 0 ? "Free" : inr.format(o.totals.shipping)}
                          {o.totals.extraDiscount > 0 &&
                            ` · Extra discount -${inr.format(o.totals.extraDiscount)}`}
                        </p>
                      </div>
                      <div>
                        <p className="mb-2 font-semibold text-forest-950">Customer</p>
                        <p>{o.customer.name}</p>
                        <p>{o.customer.phone}</p>
                        <p className="break-all">{o.customer.email}</p>
                        <p className="mt-3 font-semibold text-forest-950">Ship to</p>
                        <p>
                          {o.shipping.address}, {o.shipping.city}, {o.shipping.state} -{" "}
                          {o.shipping.pincode}
                        </p>
                        <p className="mt-3 text-xs text-forest-700">
                          {o.payment.method === "cod" ? "Cash on Delivery" : "Online"} · Payment{" "}
                          {o.payment.status}
                        </p>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex items-center justify-between text-sm text-forest-700">
            <span>
              {data.total} order{data.total === 1 ? "" : "s"} · Page {data.page} of {data.pages}
            </span>
            <div className="flex gap-2">
              <button
                disabled={page <= 1}
                onClick={() => {
                  setPage((p) => p - 1);
                  setData(null);
                }}
                className="rounded-lg border border-gold-500/50 px-3 py-1.5 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                disabled={page >= data.pages}
                onClick={() => {
                  setPage((p) => p + 1);
                  setData(null);
                }}
                className="rounded-lg border border-gold-500/50 px-3 py-1.5 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}