import type { Product } from "@/types/product";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:5000/api";

async function request<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API_URL}${path}`, { next: { revalidate: 60 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API ${res.status} for ${path}`);
  return res.json() as Promise<T>;
}

export async function getProducts(
  params: { category?: string; q?: string } = {}
): Promise<Product[]> {
  const qs = new URLSearchParams();
  if (params.category) qs.set("category", params.category);
  if (params.q) qs.set("q", params.q);
  const query = qs.toString();

  const data = await request<{ products: Product[] }>(
    `/products${query ? `?${query}` : ""}`
  );
  return data?.products ?? [];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const data = await request<{ product: Product }>(
    `/products/${encodeURIComponent(slug)}`
  );
  return data?.product ?? null;
}

// Same category ke products pehle, phir baaki; current product hata kar
export async function getMoreProducts(
  product: Product,
  limit = 8
): Promise<Product[]> {
  const all = await getProducts();
  const others = all.filter((p) => p.id !== product.id);
  const sameCategory = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...sameCategory, ...rest].slice(0, limit);
}