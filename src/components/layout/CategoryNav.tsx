
import Link from "next/link";
import { NAV_CATEGORIES } from "@/data/categories";

export default function CategoryNav({
  activeSlug,
}: {
  activeSlug?: string;
}) {
  return (
    <nav
      aria-label="Product categories"
      className="nav-marquee-wrapper border-b border-gold-500/30 bg-cream-50"
    >
      <div className="nav-marquee-reverse mx-auto max-w-[1600px]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex w-max shrink-0 items-center gap-2 px-4 py-3 lg:px-8"
          >
            {NAV_CATEGORIES.map(({ slug, label, icon: Icon }) => {
              const active = slug === activeSlug;

              return (
                <li key={slug} className="shrink-0">
                  <Link
                    href={`/category/${slug.toLowerCase()}`}
                    tabIndex={copy === 1 ? -1 : undefined}
                    aria-current={
                      copy === 0 && active ? "page" : undefined
                    }
                    className={`flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-cream-100 ${
                      active
                        ? "text-gold-500"
                        : "text-forest-950"
                    }`}
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-forest-900 text-gold-300">
                      <Icon size={20} />
                    </span>

                    <span className="whitespace-nowrap font-display text-sm font-medium leading-tight">
                      {label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </nav>
  );
}
