import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/api";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

const STATIC_PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/products", priority: 0.9 },
  { path: "/about", priority: 0.5 },
  { path: "/faqs", priority: 0.5 },
  { path: "/contact", priority: 0.5 },
  { path: "/shipping-policy", priority: 0.3 },
  { path: "/refund-policy", priority: 0.3 },
  { path: "/privacy-policy", priority: 0.3 },
  { path: "/terms-and-conditions", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const categories = [...new Set(products.map((p) => p.category))];

  return [
    ...STATIC_PAGES.map(({ path, priority }) => ({
      url: absoluteUrl(path),
      changeFrequency: "weekly" as const,
      priority,
    })),
    ...categories.map((category) => ({
      url: absoluteUrl(`/category/${category}`),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...products.map((p) => ({
      url: absoluteUrl(`/product/${p.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}