import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogLayout from "@/components/layout/CatalogLayout";
import ProductListing from "@/components/product/ProductListing";
import { getCategoryMeta } from "@/data/categories";
import { getProducts } from "@/lib/api";
import { titleCase } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function loadCategory(slug: string) {
  const meta = getCategoryMeta(slug);
  if (meta) {
    const products = await getProducts({
      category: meta.match === "all" ? undefined : meta.match.join(","),
    });
    return { title: meta.title, products };
  }

  // Admin ne naya category slug banaya ho to bhi page chale (jab uske products hon)
  if (!SLUG.test(slug)) return null;
  const products = await getProducts({ category: slug });
  return products.length > 0 ? { title: titleCase(slug), products } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await loadCategory(slug);
  if (!category) return {};

  return {
    title: `${category.title} | Amvera`,
    description: `Shop ${category.title} online from Amvera. Free shipping above ₹799, PAN India delivery.`,
    alternates: { canonical: `/category/${slug}` },
    // Khaali category pages search me nahi aane chahiye
    ...(category.products.length === 0 ? { robots: { index: false } } : {}),
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await loadCategory(slug);
  if (!category) notFound();

  return (
    <CatalogLayout activeSlug={slug}>
      <ProductListing title={category.title} products={category.products} />
    </CatalogLayout>
  );
}