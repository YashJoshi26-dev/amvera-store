
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { BANNERS } from "@/data/banners";

const INTERVAL_MS = 5000;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = BANNERS.length;

  const go = useCallback(
    (direction: 1 | -1) => {
      if (total <= 1) return;
      setIndex((current) => (current + direction + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (paused || total <= 1) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused, total]);

  if (!total) return null;

  return (
    <section
      aria-label="AMVERA promotions"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="group relative mb-7 overflow-hidden rounded-2xl border border-[#C9A227]/30 bg-[#0A1F16] shadow-md sm:rounded-3xl"
    >
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {BANNERS.map((banner, i) => (
          <article
            key={banner.id}
            aria-hidden={i !== index}
            className="relative flex min-h-[260px] w-full shrink-0 items-center sm:min-h-[320px] lg:min-h-[390px]"
          >
            <Image
              src={banner.image}
              alt={banner.imageAlt}
              fill
              priority={i === 0}
              sizes="(max-width: 768px) 100vw, 1600px"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#071D13]/55 via-[#0A2419]/20 to-transparent" />

            <div className="relative z-10 max-w-2xl px-6 py-12 sm:px-10 lg:px-16">
              <p className="mb-4 inline-flex items-center rounded-full border border-[#F0D58A]/50 bg-[#0A1F16]/30 px-4 py-2 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F0D58A] sm:text-xs">
                {banner.eyebrow}
              </p>

              <h2 className="font-display text-3xl font-semibold leading-tight text-[#FFFFFF] sm:text-4xl lg:text-6xl">
                {banner.title}
                <span className="mt-1 block bg-gradient-to-r from-[#F0D58A] to-[#C9A227] bg-clip-text text-transparent">
                  {banner.highlight}
                </span>
              </h2>

              <p className="mt-4 max-w-md text-xs leading-6 text-white sm:text-sm">
                Discover the finest selection of premium quality products
                from AMVERA.
              </p>

              <Link
                href={banner.href}
                tabIndex={i === index ? 0 : -1}
                className="mt-6 inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-[#E8C66B] to-[#C9A227] px-6 py-3 font-display text-xs font-bold uppercase tracking-wider text-[#0A1F16] shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                Shop Now
                <ArrowRight size={16} />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-[#0A1F16]/40 text-white backdrop-blur-sm transition hover:bg-[#C9A227] hover:text-[#0A1F16] sm:left-5 sm:h-11 sm:w-11"
          >
            <ChevronLeft size={21} />
          </button>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-[#0A1F16]/40 text-white backdrop-blur-sm transition hover:bg-[#C9A227] hover:text-[#0A1F16] sm:right-5 sm:h-11 sm:w-11"
          >
            <ChevronRight size={21} />
          </button>

          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {BANNERS.map((banner, i) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-8 bg-[#D4A63A]"
                    : "w-2 bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
