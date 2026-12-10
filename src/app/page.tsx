
import type { Metadata } from "next";
import Sidebar from "@/components/layout/Sidebar";
import HeroSlider from "@/components/home/HeroSlider";
import ProductListing from "@/components/product/ProductListing";
import ShopByVideo from "@/components/home/ShopByVideo";
import { getProducts } from "@/lib/api";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="mx-auto flex w-full max-w-[1600px] min-w-0 flex-col bg-white md:flex-row">
      <Sidebar activeSlug="all" />

      <main className="min-w-0 flex-1 px-3 py-4 sm:px-5 lg:px-6 lg:py-6">
        <HeroSlider />

        <ProductListing
          title="Premium Quality Dry Fruits & Seeds"
          products={products}
        />

        <ShopByVideo />
      </main>
    </div>
  );
}
