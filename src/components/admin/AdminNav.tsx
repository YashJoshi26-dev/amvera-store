"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin sections" className="mb-6 flex gap-2 border-b border-gold-500/30">
      {TABS.map((t) => {
        const active = pathname.startsWith(t.href);
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={active ? "page" : undefined}
            className={`-mb-px border-b-2 px-4 py-2 font-display text-sm font-semibold transition ${
              active
                ? "border-gold-500 text-forest-950"
                : "border-transparent text-forest-700 hover:text-forest-950"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}