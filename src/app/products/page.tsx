import type { Metadata } from "next";
import CatalogLayout from "@/components/layout/CatalogLayout";
import ProductListing from "@/components/product/ProductListing";
import { getProducts } from "@/lib/api";

export const metadata: Metadata = {
  title: "All Products | Amvera",
  description:
    "Browse all dry fruits, nuts, seeds and spices from Amvera. Free shipping above ₹799.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <CatalogLayout activeSlug="all">
      <ProductListing title="All Products" products={products} />
    </CatalogLayout>
  );
}