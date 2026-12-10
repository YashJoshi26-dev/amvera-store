import type { OrderStatus, OrderView } from "@/types/order";


const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export const STATUS: Record<OrderStatus, { label: string; className: string }> = {
  placed: { label: "Order Placed", className: "bg-gold-500/20 text-forest-950" },
  confirmed: { label: "Confirmed", className: "bg-leaf-500/15 text-leaf-500" },
  shipped: { label: "Shipped", className: "bg-forest-900 text-gold-300" },
  delivered: { label: "Delivered", className: "bg-leaf-500 text-white" },
  cancelled: { label: "Cancelled", className: "bg-red-100 text-red-700" },
};

export default function OrderCard({ order }: { order: OrderView }) {
  const status = STATUS[order.status];

  return (
    <article className="rounded-2xl border border-gold-500/30 bg-white p-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-lg font-semibold text-forest-950">
            {order.orderId}
          </p>
          <p className="text-xs text-forest-700">
            Placed on {dateFmt.format(new Date(order.createdAt))}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}
        >
          {status.label}
        </span>
      </header>

      <ul className="mt-4 divide-y divide-gold-500/20 border-y border-gold-500/20">
        {order.items.map((item, i) => (
          <li
            key={`${item.name}-${i}`}
            className="flex items-center justify-between gap-4 py-2 text-sm"
          >
            <span className="min-w-0 text-forest-950">
              {item.name}{" "}
              <span className="text-forest-700">
                ({item.weight}) × {item.qty}
              </span>
            </span>
            <span className="shrink-0 font-medium">
              {inr.format(item.price * item.qty)}
            </span>
          </li>
        ))}
      </ul>

      <dl className="mt-4 space-y-1 text-sm">
        <div className="flex justify-between">
          <dt className="text-forest-700">Shipping</dt>
          <dd>{order.totals.shipping === 0 ? "Free" : inr.format(order.totals.shipping)}</dd>
        </div>
        {order.totals.extraDiscount > 0 && (
          <div className="flex justify-between text-leaf-500">
            <dt>Extra 5% off</dt>
            <dd>-{inr.format(order.totals.extraDiscount)}</dd>
          </div>
        )}
        <div className="flex justify-between text-base font-semibold text-forest-950">
          <dt>Total</dt>
          <dd>{inr.format(order.totals.total)}</dd>
        </div>
      </dl>

      <p className="mt-4 text-xs text-forest-700">
        {order.payment.method === "cod" ? "Cash on Delivery" : "Online payment"} ·
        Delivering to {order.shipping.city}, {order.shipping.state} -{" "}
        {order.shipping.pincode}
      </p>
    </article>
  );
}