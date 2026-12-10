"use client";

import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/store/cart";
import { computeTotals } from "@/lib/pricing";
import type { Product } from "@/types/product";
import { useHydrated } from "./userHydrated";

export type CartLine = { product: Product; qty: number };

type Catalog = {
  key: string;
  products: Record<string, Product>;
  failed: boolean;
};

export function useCartLines() {
  const items = useCart((s) => s.items);
  const removeItem = useCart((s) => s.removeItem);
  const hydrated = useHydrated();
  const [catalog, setCatalog] = useState<Catalog>({
    key: "",
    products: {},
    failed: false,
  });

  const idsKey = useMemo(
    () => items.map((i) => i.id).sort().join(","),
    [items]
  );

  useEffect(() => {
    if (!hydrated || !idsKey) return;
    const controller = new AbortController();

    fetch(`/api/products?ids=${idsKey}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Products API ${res.status}`);
        return res.json() as Promise<{ products: Product[] }>;
      })
      .then(({ products }) => {
        const map = Object.fromEntries(products.map((p) => [p.id, p]));
        setCatalog({ key: idsKey, products: map, failed: false });
        // Jo products ab exist nahi karte, cart se hata do
        idsKey
          .split(",")
          .filter((id) => !map[id])
          .forEach(removeItem);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setCatalog({ key: idsKey, products: {}, failed: true });
      });

    return () => controller.abort();
  }, [hydrated, idsKey, removeItem]);

  return useMemo(() => {
    const ready =
      hydrated &&
      (items.length === 0 ||
        items.every((i) => i.id in catalog.products) ||
        catalog.key === idsKey);

    const lines: CartLine[] = ready
      ? items.flatMap(({ id, qty }) => {
          const product = catalog.products[id];
          return product ? [{ product, qty }] : [];
        })
      : [];

    const purchasable = lines.filter((l) => l.product.inStock);
    const totals = computeTotals(
      purchasable.map(({ product, qty }) => ({
        price: product.price,
        mrp: product.mrp,
        qty,
      }))
    );

    // `hydrated` = cart + catalog loaded; CartView/CheckoutForm ko badalna nahi padta
    return {
      lines,
      purchasable,
      totals,
      hydrated: ready,
      failed: catalog.failed && catalog.key === idsKey,
    };
  }, [items, hydrated, catalog, idsKey]);
}