import Link from "next/link";
import type { ReactNode } from "react";

export default function InfoPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-forest-700">
        <Link href="/" className="hover:text-gold-500">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-forest-950">{title}</span>
      </nav>

      <h1 className="font-display text-3xl font-semibold text-forest-950 sm:text-4xl">
        {title}
      </h1>
      {updated && (
        <p className="mt-2 text-xs text-forest-700">Last updated: {updated}</p>
      )}

      <div className="mt-8 space-y-8">{children}</div>
    </div>
  );
}

export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-3 font-display text-xl font-semibold text-forest-950">
        {title}
      </h2>
      <div className="space-y-3 text-sm leading-relaxed text-forest-950/85 [&_a]:text-gold-500 [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}