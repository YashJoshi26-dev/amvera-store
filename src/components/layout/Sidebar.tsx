
import Link from "next/link";
import Image from "next/image";
import { SIDEBAR_ITEMS } from "@/data/categories";

type SidebarProps = {
  activeSlug?: string;
};

export default function Sidebar({
  activeSlug = "all",
}: SidebarProps) {
  return (
    <aside
      aria-label="Product categories"
      className="w-[104px] shrink-0 border-r border-[#E5D8BC] bg-[#F7F2E8] sm:w-[150px] lg:w-[230px] xl:w-[250px]"
    >
      <nav className="sticky top-0 max-h-[calc(100dvh-80px)] overflow-y-auto py-3">
        <ul className="flex flex-col gap-2 px-2 sm:px-3 lg:gap-3 lg:px-3">

          {SIDEBAR_ITEMS.map((item) => {
            const isActive = activeSlug === item.slug;

            return (
              <li key={item.slug}>
                <Link
                  href={`/category/${item.slug}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                    group flex min-h-[76px] flex-col items-center justify-center
                    gap-1 rounded-xl border border-transparent px-1 py-2
                    transition-all duration-200
                    sm:min-h-[88px] sm:flex-row sm:justify-start sm:gap-2
                    sm:px-2
                    lg:min-h-[76px] lg:gap-3 lg:px-3
                    ${
                      isActive
                        ? "border-[#C9A227] bg-[#0F2A1F] text-[#F7F2E8] shadow-sm"
                        : "text-[#0A1F16] hover:border-[#D8C9A8] hover:bg-[#EFE8DC]"
                    }
                  `}
                >
                  <div
                    className={`
                      relative h-11 w-11 shrink-0 overflow-hidden rounded-full
                      border bg-white transition-transform duration-200
                      group-hover:scale-105 sm:h-12 sm:w-12
                      lg:h-14 lg:w-14
                      ${
                        isActive
                          ? "border-[#D4B45F] ring-2 ring-[#C9A227]/20"
                          : "border-[#E5D8BC]"
                      }
                    `}
                  >
                    <Image
                      src={item.image}
                      alt={item.label}
                      fill
                      sizes="(max-width: 640px) 44px, 56px"
                      className="object-cover"
                    />
                  </div>

                  <span
                    className={`
                      w-full text-center text-[10px] font-medium leading-tight
                      sm:text-left sm:text-[11px]
                      lg:text-[14px] lg:leading-snug
                      ${
                        isActive
                          ? "font-semibold"
                          : "group-hover:text-[#9B7738]"
                      }
                    `}
                  >
                    {item.label}
                  </span>

                  <span className="hidden text-lg sm:ml-auto sm:block">
                    ›
                  </span>
                </Link>
              </li>
            );
          })}

        </ul>
      </nav>
    </aside>
  );
}
