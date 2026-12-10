import type { Metadata } from "next";
import Sidebar from "@/components/layout/Sidebar";
import HeroSlider from "@/components/home/HeroSlider";
import ProductListing from "@/components/product/ProductListing";
import { getProducts } from "@/lib/api";




export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="mx-auto flex w-full max-w-[1600px] bg-[#	#FFFFFF]">
      <Sidebar activeSlug="all" />

      <main className="min-w-0 flex-1 px-2 py-4 sm:px-4 lg:px-6 lg:py-6">
        <HeroSlider />

        <ProductListing
          title="Premium Quality Dry Fruits & Seeds"
          products={products}
        />
      </main>
    </div>
  );
}
