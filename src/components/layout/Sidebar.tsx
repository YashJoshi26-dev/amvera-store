
import Link from "next/link";
import Image from "next/image";
import { SIDEBAR_ITEMS } from "@/data/categories";

type SidebarProps = {
  activeSlug?: string;
};

export default function Sidebar({ activeSlug = "all" }: SidebarProps) {
  return (
    <div className="w-full shrink-0 md:w-[230px] lg:w-[250px]">
      {/* Mobile Categories */}
    
<nav className="group overflow-hidden border-b border-[#E5D8BC] bg-[#F7F2E8] md:hidden">
  <div className="category-marquee flex w-max">
    {[0, 1].map((copy) => (
      <ul
        key={copy}
        aria-hidden={copy === 1}
        className="flex shrink-0 gap-3 px-3 py-3"
      >
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = activeSlug === item.slug;

          return (
            <li key={item.slug} className="shrink-0">
              <Link
                href={`/category/${item.slug}`}
                tabIndex={copy === 1 ? -1 : undefined}
                aria-current={isActive ? "page" : undefined}
                className="flex w-[76px] flex-col items-center gap-1.5"
              >
                <div
                  className={`relative h-12 w-12 overflow-hidden rounded-full border bg-white ${
                    isActive
                      ? "border-[#C9A227] ring-2 ring-[#C9A227]/30"
                      : "border-[#E5D8BC]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={copy === 1 ? "" : item.label}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>

                <span
                  className={`line-clamp-2 text-center text-[11px] leading-tight ${
                    isActive
                      ? "font-semibold text-[#9B7738]"
                      : "font-medium text-[#0A1F16]"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    ))}
  </div>
</nav>

      {/* Desktop Sidebar */}
      <aside
        aria-label="Product categories"
        className="hidden border-r border-[#E5D8BC] bg-[#F7F2E8] md:block"
      >
        <nav className="sticky top-20 max-h-[calc(100dvh-80px)] overflow-y-auto py-3">
          <ul className="flex flex-col gap-3 px-3">
            {SIDEBAR_ITEMS.map((item) => {
              const isActive = activeSlug === item.slug;

              return (
                <li key={item.slug}>
                  <Link
                    href={`/category/${item.slug}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex min-h-[76px] items-center gap-3 rounded-xl border px-3 py-2 transition ${
                      isActive
                        ? "border-[#C9A227] bg-[#0F2A1F] text-[#F7F2E8] shadow-sm"
                        : "border-transparent text-[#0A1F16] hover:border-[#D8C9A8] hover:bg-[#EFE8DC]"
                    }`}
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#E5D8BC] bg-white lg:h-14 lg:w-14">
                      <Image
                        src={item.image}
                        alt={item.label}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>

                    <span className="flex-1 text-sm font-medium leading-snug">
                      {item.label}
                    </span>

                    <span className="text-lg">›</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </div>
  );
}
