
import { SITE } from "@/config/site";
import type { Product } from "@/types/product";

export const siteUrl = (
  process.env.SITE_URL ?? "https://amveranutsandspicesprivatelimited.com"
).replace(/\/+$/, "");

export const absoluteUrl = (path: string): string =>
  path.startsWith("http") ? path : `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

export const titleCase = (slug: string): string =>
  slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

export function organizationJsonLd() {
  const sameAs = Object.values(SITE.social).filter(Boolean);
  const hasContact = Boolean(SITE.email || SITE.phone);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.legalName,
    alternateName: SITE.name,
    url: siteUrl,
    logo: absoluteUrl("/logo.png"),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(hasContact
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
            ...(SITE.email ? { email: SITE.email } : {}),
            ...(SITE.phone ? { telephone: SITE.phone } : {}),
          },
        }
      : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: siteUrl,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productJsonLd(p: Product) {
  const images = p.images?.length ? p.images : p.image ? [p.image] : [];
  const description = p.description?.trim();

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.name} ${p.weight}`,
    sku: p.id,
    category: titleCase(p.category),
    brand: { "@type": "Brand", name: SITE.name },
    ...(images.length > 0 ? { image: images } : {}),
    ...(description ? { description } : {}),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${p.slug}`),
      priceCurrency: "INR",
      price: p.price,
      itemCondition: "https://schema.org/NewCondition",
      availability: p.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: { "@type": "Organization", name: SITE.legalName },
    },
  };
}
