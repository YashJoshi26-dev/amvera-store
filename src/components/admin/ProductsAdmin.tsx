"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Nut, Pencil, Plus, Trash2 } from "lucide-react";
import { adminFetch } from "@/lib/adminApi";
import type { Product } from "@/types/product";
import ProductForm from "./ProductForm";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

type Editing = Product | "new" | null;

export default function ProductsAdmin() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Editing>(null);
  const [busyId, setBusyId] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    adminFetch<{ products: Product[] }>("/api/products", {
      signal: controller.signal,
      cache: "no-store",
    })
      .then((d) => setProducts(d.products))
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Could not load products");
      });

    return () => controller.abort();
  }, []);

  const categories = useMemo(
    () => [...new Set((products ?? []).map((p) => p.category))].sort(),
    [products]
  );

  const onSaved = (saved: Product) => {
    setProducts((list) => {
      const current = list ?? [];
      return current.some((p) => p.id === saved.id)
        ? current.map((p) => (p.id === saved.id ? saved : p))
        : [saved, ...current];
    });
    setEditing(null);
  };

  const toggleStock = async (p: Product) => {
    setBusyId(p.id);
    setError("");
    try {
      const { product } = await adminFetch<{ product: Product }>(
        `/api/admin/products/${p.id}`,
        { method: "PATCH", body: JSON.stringify({ inStock: !p.inStock }) }
      );
      setProducts((list) => list?.map((x) => (x.id === product.id ? product : x)) ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update product");
    } finally {
      setBusyId("");
    }
  };

  const remove = async (p: Product) => {
    if (!window.confirm(`Delete "${p.name} ${p.weight}"? This cannot be undone.`)) return;

    setBusyId(p.id);
    setError("");
    try {
      await adminFetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
      setProducts((list) => list?.filter((x) => x.id !== p.id) ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete product");
    } finally {
      setBusyId("");
    }
  };

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-forest-700">
          {products ? `${products.length} products` : ""}
        </p>
        {editing === null && (
          <button
            onClick={() => setEditing("new")}
            className="flex items-center gap-2 rounded-xl border-2 border-gold-500 bg-gold-gradient px-4 py-2 font-display text-sm font-semibold text-forest-950"
          >
            <Plus size={16} /> Add product
          </button>
        )}
      </div>

      {editing !== null && (
        <ProductForm
          key={editing === "new" ? "new" : editing.id}
          initial={editing === "new" ? undefined : editing}
          categories={categories}
          onSaved={onSaved}
          onCancel={() => setEditing(null)}
        />
      )}

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {!products && !error && <div className="h-48 animate-pulse rounded-2xl bg-cream-100" />}

      {products && (
        <ul className="space-y-3">
          {products.map((p) => (
            <li
              key={p.id}
              className="flex flex-wrap items-center gap-4 rounded-2xl border border-gold-500/30 bg-white p-4"
            >
              <div className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-cream-100">
               {(p.images?.[0] || p.image) ? (
  <Image
    src={p.images?.[0] || p.image!}
    alt={p.name}
    fill
    unoptimized
    className="object-cover"
  />
) : (
  <Nut size={22} className="text-forest-700/40" aria-hidden />
)}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-forest-950">
                  {p.name} <span className="text-forest-700">({p.weight})</span>
                </p>
                <p className="text-xs text-forest-700">
                  {inr.format(p.price)} <span className="line-through">{inr.format(p.mrp)}</span> ·{" "}
                  {p.category}
                  {p.bestSeller && " · Best seller"}
                </p>
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={p.inStock}
                  disabled={busyId === p.id}
                  onChange={() => toggleStock(p)}
                />
                In stock
              </label>

              <div className="flex gap-2">
                <button
                  onClick={() => setEditing(p)}
                  aria-label={`Edit ${p.name}`}
                  className="rounded-lg border border-gold-500/50 p-2 text-forest-950 hover:bg-cream-100"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => remove(p)}
                  disabled={busyId === p.id}
                  aria-label={`Delete ${p.name}`}
                  className="rounded-lg border border-red-300 p-2 text-red-700 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}