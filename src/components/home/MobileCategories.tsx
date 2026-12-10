
import Link from "next/link";
import Image from "next/image";
import { SIDEBAR_ITEMS } from "@/data/categories";

export default function MobileCategories({
  activeSlug = "all",
}: {
  activeSlug?: string;
}) {
  return (
    <section className="mb-7 lg:hidden">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-xl font-semibold text-[#173B2E]">
          Shop by Category
        </h2>

        <Link
          href="/category/all"
          className="text-xs font-semibold text-[#B18A32]"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-6">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = activeSlug === item.slug;

          return (
            <Link
              key={item.slug}
              href={`/category/${item.slug}`}
              className="group flex flex-col items-center gap-2"
            >
              <div
                className={`relative aspect-square w-full max-w-[88px] overflow-hidden rounded-2xl border bg-[#FBF7EC] transition-all duration-200 ${
                  isActive
                    ? "border-[#C9A227] ring-2 ring-[#C9A227]/20"
                    : "border-[#E8DFC1] group-hover:border-[#C9A227]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="(max-width: 640px) 28vw, 88px"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <span
                className={`max-w-full text-center text-[11px] font-medium leading-tight sm:text-xs ${
                  isActive
                    ? "text-[#173B2E] font-semibold"
                    : "text-[#4B554D]"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
