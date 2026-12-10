
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Volume2, VolumeX, ArrowRight } from "lucide-react";
import { SHOP_VIDEOS, type ShopVideo } from "@/data/videos";

function VideoCard({
  video,
  duplicate = false,
}: {
  video: ShopVideo;
  duplicate?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.play().catch(() => {});
        } else {
          element.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const element = videoRef.current;
    if (!element) return;

    const nextMuted = !muted;

    element.muted = nextMuted;
    setMuted(nextMuted);

    if (!nextMuted) {
      element.play().catch(() => {});
    }
  };

  return (
    <article className="shop-video-card group relative w-[190px] shrink-0 overflow-hidden rounded-2xl border border-gold-500/30 bg-forest-950 shadow-md sm:w-[220px]">
      <div className="relative aspect-[9/14] overflow-hidden">
        <video
          ref={videoRef}
          src={video.videoUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={video.title}
          className="h-full w-full object-cover"
        />

        {/* Sound Button - Original Video Only */}
        {!duplicate && (
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Unmute video" : "Mute video"}
            className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/75"
          >
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        )}

        {/* Video Content - Original + Duplicate */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-4 pt-12 text-white">
          <h3 className="line-clamp-2 font-display text-sm font-semibold">
            {video.title}
          </h3>

          <Link
            href={video.href}
            tabIndex={duplicate ? -1 : 0}
            aria-hidden={duplicate}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold-500 px-4 py-2 text-xs font-semibold text-forest-950 transition hover:bg-gold-300"
          >
            Shop Now <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ShopByVideo() {
  if (!SHOP_VIDEOS.length) return null;

  return (
    <section className="shop-video-section my-15 py-5 sm:my-14 sm:py-8">
      {/* Center Heading */}
      <div className="mx-auto mb-6 flex w-full max-w-[1600px] justify-center px-4 text-center sm:mb-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#B8862B]">
            Experience AMVERA
          </p>

          <h2 className="font-display text-2xl font-semibold text-forest-950 sm:text-3xl lg:text-4xl">
            AMVERA IN LIFE
          </h2>

          <p className="mt-2 text-sm text-forest-700">
            A closer look at the goodness you bring home.
          </p>
        </div>
      </div>

      {/* Full Width Continuous Video Slider */}
      <div className="shop-video-marquee group">
        <div className="shop-video-track">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 gap-4 px-2 sm:gap-5"
            >
              {SHOP_VIDEOS.map((video) => (
                <VideoCard
                  key={`${copy}-${video.id}`}
                  video={video}
                  duplicate={copy === 1}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
