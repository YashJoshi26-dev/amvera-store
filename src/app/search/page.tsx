import type { Metadata } from "next";
import CatalogLayout from "@/components/layout/CatalogLayout";
import ProductListing from "@/components/product/ProductListing";
import { getProducts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Search | Amvera",
  robots: { index: false },
};

type Props = { searchParams: Promise<{ q?: string | string[] }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim().slice(0, 60) ?? "";
  const products = query ? await getProducts({ q: query }) : [];

  return (
    <CatalogLayout activeSlug="">
      {query ? (
        <ProductListing title={`Results for "${query}"`} products={products} />
      ) : (
        <p className="py-20 text-center text-forest-700">
          Type a product name in the search bar.
        </p>
      )}
    </CatalogLayout>
  );
}