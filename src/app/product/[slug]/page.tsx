
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Truck, ShieldCheck, PackageCheck } from "lucide-react";
import AddToCart from "@/components/product/AddToCart";
import ProductCard from "@/components/product/ProductCard";
import ProductGallery from "@/components/product/ProductGallery";
import JsonLd from "@/components/seo/JsonLd";
import { getMoreProducts, getProductBySlug } from "@/lib/api";
import { breadcrumbJsonLd, productJsonLd, titleCase } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) return {};

  const title = `${product.name} ${product.weight} | Amvera`;
  const summary = product.description?.trim();
  const description = summary
    ? summary.slice(0, 160)
    : `Buy ${product.name} (${product.weight}) online from Amvera. Free shipping above ₹799, PAN India delivery.`;

  const image = product.images?.[0] ?? product.image;

  return {
    title,
    description,
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      type: "website",
      url: `/product/${product.slug}`,
      siteName: "Amvera",
      locale: "en_IN",
      title,
      description,
      images: [
        {
          url: image ?? "/logo.png",
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : ["/logo.png"],
    },
  };
}

const TRUST = [
  { icon: Truck, text: "Free shipping above ₹799" },
  { icon: PackageCheck, text: "PAN India delivery in 5-7 days" },
  { icon: ShieldCheck, text: "Quality checked & freshly packed" },
];

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const more = await getMoreProducts(product, 8);

  const discount =
    product.mrp > 0
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  const images = product.images?.length
    ? product.images
    : product.image
      ? [product.image]
      : [];

  const highlights = product.highlights ?? [];
  const details = product.details ?? [];
  const description = product.description?.trim();
  const categoryName = titleCase(product.category);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 lg:px-8">
      <JsonLd data={productJsonLd(product)} />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          {
            name: categoryName,
            path: `/category/${product.category}`,
          },
          {
            name: product.name,
            path: `/product/${product.slug}`,
          },
        ])}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-forest-700">
        <Link href="/" className="hover:text-gold-500">
          Home
        </Link>

        <span className="mx-2">/</span>

        <Link
          href={`/category/${product.category}`}
          className="hover:text-gold-500"
        >
          {categoryName}
        </Link>

        <span className="mx-2">/</span>

        <span className="text-forest-950">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <ProductGallery
          images={images}
          name={product.name}
          bestSeller={product.bestSeller}
        />

        <div>
          <h1 className="font-display text-3xl font-semibold text-forest-950 sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-2 text-forest-700">{product.weight}</p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-forest-950">
              {inr.format(product.price)}
            </span>

            <span className="text-lg text-forest-700/70 line-through">
              {inr.format(product.mrp)}
            </span>

            {discount > 0 && (
              <span className="rounded-md bg-leaf-500/10 px-2 py-0.5 text-sm font-semibold text-leaf-500">
                {discount}% off
              </span>
            )}
          </div>

          <p className="mt-1 text-xs text-forest-700">
            Inclusive of all taxes
          </p>

          {highlights.length > 0 && (
            <ul className="mt-6 list-disc space-y-1.5 pl-5 text-sm text-forest-950/85">
              {highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}

          <div className="mt-8">
            <AddToCart
              productId={product.id}
              inStock={product.inStock}
            />
          </div>

          <ul className="mt-8 space-y-3 rounded-2xl border border-gold-500/30 bg-cream-100 p-5">
            {TRUST.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-3 text-sm text-forest-950"
              >
                <Icon size={18} className="text-gold-500" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {(description || details.length > 0) && (
        <section className="mt-12 grid gap-8 border-t border-gold-500/30 pt-10 lg:grid-cols-2">
          {description && (
            <div>
              <h2 className="font-display text-2xl font-semibold text-forest-950">
                About this product
              </h2>

              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-forest-950/85">
                {description}
              </p>
            </div>
          )}

          {details.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-semibold text-forest-950">
                Product details
              </h2>

              <dl className="mt-4 divide-y divide-gold-500/20 rounded-2xl border border-gold-500/30 bg-white text-sm">
                {details.map((d) => (
                  <div
                    key={d.label}
                    className="grid grid-cols-[130px_1fr] gap-4 px-4 py-3"
                  >
                    <dt className="font-medium text-forest-950">
                      {d.label}
                    </dt>

                    <dd className="text-forest-950/85">
                      {d.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>
      )}

      {more.length > 0 && (
        <section className="mt-14 border-t border-gold-500/30 pt-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-forest-950">
              More products
            </h2>

            <Link
              href="/products"
              className="text-sm font-semibold text-gold-500 underline"
            >
              View all
            </Link>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {more.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
