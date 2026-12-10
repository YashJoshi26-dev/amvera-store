import Link from "next/link";
import { NAV_CATEGORIES } from "@/data/categories";

export default function CategoryNav({ activeSlug }: { activeSlug?: string }) {
  return (
    <nav
      aria-label="Product categories"
      className="border-b border-gold-500/30 bg-cream-50"
    >
      <ul className="mx-auto flex max-w-[1600px] gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] lg:px-8">
        {NAV_CATEGORIES.map(({ slug, label, icon: Icon }) => {
          const active = slug === activeSlug;
          return (
            <li key={slug} className="shrink-0">
              <Link
                href={`/category/${slug}`}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-cream-100 ${
                  active ? "text-gold-500" : "text-forest-950"
                }`}
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-forest-900 text-gold-300">
                  <Icon size={20} />
                </span>
                <span className="font-display text-sm font-medium leading-tight">
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}