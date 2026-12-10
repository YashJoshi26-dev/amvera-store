"use client";

import Image from "next/image";
import { useState } from "react";
import { Nut } from "lucide-react";

export default function ProductGallery({
  images,
  name,
  bestSeller,
}: {
  images: string[];
  name: string;
  bestSeller?: boolean;
}) {
  const [active, setActive] = useState(0);
  const current = images[Math.min(active, images.length - 1)];

  return (
    <div>
      <div className="relative grid aspect-square place-items-center overflow-hidden rounded-3xl border border-gold-500/40 bg-cream-100">
        {bestSeller && (
          <span className="absolute left-0 top-5 z-10 rounded-r-md bg-gold-500 px-4 py-1 font-display text-sm font-semibold text-forest-950">
            Best Seller
          </span>
        )}
        {current ? (
          <Image
            key={current}
            src={current}
            alt={name}
            fill
            priority
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <Nut size={96} className="text-forest-700/30" aria-hidden />
        )}
      </div>

      {images.length > 1 && (
        <ul className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === active}
                className={`relative block h-16 w-16 overflow-hidden rounded-lg border-2 bg-cream-100 transition sm:h-20 sm:w-20 ${
                  i === active ? "border-gold-500" : "border-transparent hover:border-gold-500/50"
                }`}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}