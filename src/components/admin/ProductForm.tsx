"use client";

import { ChangeEvent, FormEvent, ReactNode, useState } from "react";
import Image from "next/image";
import { adminFetch } from "@/lib/adminApi";
import type { Product } from "@/types/product";

const MAX_IMAGES = 6;

type Props = {
  initial?: Product;
  categories: string[];
  onSaved: (product: Product) => void;
  onCancel: () => void;
};

type FormState = {
  name: string;
  weight: string;
  price: string;
  mrp: string;
  category: string;
  images: string[];
  description: string;
  highlights: string; // ek line = ek bullet
  details: string; // ek line = "Label: Value"
  bestSeller: boolean;
  inStock: boolean;
};

const INPUT =
  "w-full rounded-lg border border-gold-500/50 bg-white px-3 py-2.5 text-sm text-forest-950 outline-none focus:border-gold-500";

const toLines = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

function parseDetails(text: string): { label: string; value: string }[] | null {
  const rows: { label: string; value: string }[] = [];
  for (const line of toLines(text)) {
    const i = line.indexOf(":");
    const label = line.slice(0, i).trim();
    const value = line.slice(i + 1).trim();
    if (i <= 0 || !label || !value) return null;
    rows.push({ label, value });
  }
  return rows;
}

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-forest-950">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-forest-700">{hint}</p>}
    </div>
  );
}

export default function ProductForm({ initial, categories, onSaved, onCancel }: Props) {
  const [form, setForm] = useState<FormState>({
    name: initial?.name ?? "",
    weight: initial?.weight ?? "",
    price: initial ? String(initial.price) : "",
    mrp: initial ? String(initial.mrp) : "",
    category: initial?.category ?? "",
    images: initial?.images ?? (initial?.image ? [initial.image] : []),
    description: initial?.description ?? "",
    highlights: (initial?.highlights ?? []).join("\n"),
    details: (initial?.details ?? []).map((d) => `${d.label}: ${d.value}`).join("\n"),
    bestSeller: initial?.bestSeller ?? false,
    inStock: initial?.inStock ?? true,
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;

    const room = MAX_IMAGES - form.images.length;
    if (room <= 0) {
      setError(`Maximum ${MAX_IMAGES} images allowed`);
      return;
    }

    setUploading(true);
    setError("");
    try {
      for (const file of files.slice(0, room)) {
        const body = new FormData();
        body.append("image", file);
        const { url } = await adminFetch<{ url: string }>("/api/admin/uploads", {
          method: "POST",
          body,
        });
        // Har image upload hote hi add: beech me fail ho to pehli wali kho nahi jati
        setForm((f) => ({ ...f, images: [...f.images, url] }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const makePrimary = (index: number) =>
    setForm((f) => ({
      ...f,
      images: [f.images[index], ...f.images.filter((_, i) => i !== index)],
    }));

  const removeImage = (index: number) =>
    setForm((f) => ({ ...f, images: f.images.filter((_, i) => i !== index) }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (saving || uploading) return;

    const details = parseDetails(form.details);
    if (!details) {
      setError('Product details ki har line "Label: Value" format me honi chahiye, jaise "Origin: California, USA"');
      return;
    }

    setSaving(true);
    setError("");
    try {
      const { product } = await adminFetch<{ product: Product }>(
        initial ? `/api/admin/products/${initial.id}` : "/api/admin/products",
        {
          method: initial ? "PATCH" : "POST",
          body: JSON.stringify({
            name: form.name.trim(),
            weight: form.weight.trim(),
            price: Number(form.price),
            mrp: Number(form.mrp),
            category: form.category.trim(),
            images: form.images,
            description: form.description.trim(),
            highlights: toLines(form.highlights),
            details,
            bestSeller: form.bestSeller,
            inStock: form.inStock,
          }),
        }
      );
      onSaved(product);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="mb-6 space-y-4 rounded-2xl border border-gold-500/40 bg-cream-100 p-5"
    >
      <h2 className="font-display text-xl font-semibold text-forest-950">
        {initial ? "Edit product" : "Add product"}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="p-name" label="Name">
          <input id="p-name" required value={form.name} onChange={(e) => set("name", e.target.value)} className={INPUT} />
        </Field>
        <Field id="p-weight" label="Weight (e.g. 500 g)">
          <input id="p-weight" required value={form.weight} onChange={(e) => set("weight", e.target.value)} className={INPUT} />
        </Field>
        <Field id="p-price" label="Price (₹)">
          <input id="p-price" type="number" min={1} step={1} required value={form.price} onChange={(e) => set("price", e.target.value)} className={INPUT} />
        </Field>
        <Field id="p-mrp" label="MRP (₹)">
          <input id="p-mrp" type="number" min={1} step={1} required value={form.mrp} onChange={(e) => set("mrp", e.target.value)} className={INPUT} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="p-category" label="Category (slug, e.g. dry-fruits-nuts)">
            <input id="p-category" list="category-options" required value={form.category} onChange={(e) => set("category", e.target.value)} className={INPUT} />
            <datalist id="category-options">
              {categories.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </Field>
        </div>
      </div>

      <div>
        <span className="mb-1 block text-sm font-medium text-forest-950">
          Images ({form.images.length}/{MAX_IMAGES})
        </span>
        {form.images.length > 0 && (
          <ul className="mb-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {form.images.map((src, i) => (
              <li key={src} className="space-y-1">
                <div className="relative aspect-square overflow-hidden rounded-lg border border-gold-500/40 bg-white">
                  <Image src={src} alt={`Product image ${i + 1}`} fill sizes="120px" className="object-cover" />
                  {i === 0 && (
                    <span className="absolute left-0 top-0 rounded-br bg-gold-500 px-1.5 py-0.5 text-[10px] font-semibold text-forest-950">
                      Primary
                    </span>
                  )}
                </div>
                <div className="flex justify-between text-[11px]">
                  {i > 0 ? (
                    <button type="button" onClick={() => makePrimary(i)} className="text-forest-950 underline">
                      Make primary
                    </button>
                  ) : (
                    <span />
                  )}
                  <button type="button" onClick={() => removeImage(i)} className="text-red-600 underline">
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={onFiles}
          disabled={uploading || form.images.length >= MAX_IMAGES}
          aria-label="Upload product images"
          className="text-sm"
        />
        {uploading && <p className="mt-1 text-xs text-forest-700">Uploading...</p>}
        <p className="mt-1 text-xs text-forest-700">
          JPG, PNG ya WebP, har image 3 MB tak. Pehli image primary hoti hai (cards me wahi dikhti hai). Square image best rahegi.
        </p>
      </div>

      <Field id="p-desc" label="Description" hint="Product page par 'About this product' me dikhega.">
        <textarea id="p-desc" rows={4} maxLength={3000} value={form.description} onChange={(e) => set("description", e.target.value)} className={INPUT} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="p-highlights" label="Highlights (ek line = ek bullet)" hint="Maximum 10 lines.">
          <textarea id="p-highlights" rows={5} value={form.highlights} onChange={(e) => set("highlights", e.target.value)} className={INPUT} placeholder={"Hand-selected, uniform size\nPacked to stay fresh"} />
        </Field>
        <Field id="p-details" label='Product details (ek line = "Label: Value")' hint="Maximum 12 lines.">
          <textarea id="p-details" rows={5} value={form.details} onChange={(e) => set("details", e.target.value)} className={INPUT} placeholder={"Origin: California, USA\nShelf life: 6 months\nStorage: Cool, dry place"} />
        </Field>
      </div>

      <div className="flex flex-wrap gap-6 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={form.inStock} onChange={(e) => set("inStock", e.target.checked)} />
          In stock
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={form.bestSeller} onChange={(e) => set("bestSeller", e.target.checked)} />
          Best seller badge
        </label>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving || uploading}
          className="rounded-xl border-2 border-gold-500 bg-gold-gradient px-6 py-2.5 font-display text-sm font-semibold text-forest-950 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Saving..." : initial ? "Save changes" : "Create product"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-gold-500/50 px-6 py-2.5 text-sm text-forest-950 hover:bg-cream-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}