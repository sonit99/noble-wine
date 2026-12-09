"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Wine } from "lucide-react";
import type { SiteConfig } from "@/types";
import { DICT, type Lang } from "@/lib/i18n";

export default function HeroBannerSlider({
  banners,
  brandName,
  lang,
}: {
  banners: SiteConfig["heroBanners"];
  brandName: string;
  lang: Lang;
}) {
  const [index, setIndex] = useState(0);
  const t = DICT[lang];

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [banners.length]);

  const current = banners[index] || banners[0];
  if (!current) return null;

  const title =
    lang === "en" && current.id === "banner-1"
      ? t.heroBanner1Title
      : lang === "en" && current.id === "banner-2"
      ? t.heroBanner2Title
      : current.title;

  const subtitle =
    lang === "en" && current.id === "banner-1"
      ? t.heroBanner1Sub
      : lang === "en" && current.id === "banner-2"
      ? t.heroBanner2Sub
      : current.subtitle;

  const ctaText =
    lang === "en" && current.id === "banner-1"
      ? t.heroBanner1Cta
      : lang === "en" && current.id === "banner-2"
      ? t.heroBanner2Cta
      : current.ctaText;

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#2c0505] via-[#660000] to-[#3a0707] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 md:py-16">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="inline-block rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              {brandName} • {t.heroBadge}
            </span>
            <h1 className="mt-4 text-2xl font-extrabold leading-tight md:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-200 md:text-base">
              {subtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={current.ctaHref}
                className="rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-bold text-gray-950 shadow transition hover:bg-amber-400"
              >
                {ctaText}
              </Link>
              <Link
                href="/lien-he"
                className="rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                {t.contactConsult}
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            {current.imageUrl ? (
              <img
                src={current.imageUrl}
                alt={title}
                className="h-56 w-full rounded-xl object-cover shadow-2xl md:h-72"
              />
            ) : (
              <div className="flex h-52 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-amber-300/40 bg-black/25 p-6 text-center md:h-64">
                <Wine className="h-12 w-12 text-amber-300/80" />
                <p className="mt-3 text-sm font-semibold text-amber-100">
                  {t.bannerPlaceholder}
                </p>
                <p className="mt-1 text-xs text-gray-300">
                  {t.bannerPlaceholderSub}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {banners.length > 1 && (
        <>
          <button
            onClick={() =>
              setIndex((prev) => (prev - 1 + banners.length) % banners.length)
            }
            aria-label="Previous"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white hover:bg-black/70"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => setIndex((prev) => (prev + 1) % banners.length)}
            aria-label="Next"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white hover:bg-black/70"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
            {banners.map((b, i) => (
              <button
                key={b.id}
                onClick={() => setIndex(i)}
                aria-label={`Banner ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-amber-400" : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
