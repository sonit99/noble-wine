"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Wine } from "lucide-react";
import type { SiteConfig } from "@/types";
import { DICT, type Lang } from "@/lib/i18n";

const EN_BANNERS: Record<string, { title: string; subtitle: string; ctaText: string }> = {
  "banner-1": {
    title: "FINE IMPORTED WINES & PREMIUM WHISKY COLLECTION",
    subtitle:
      "Curated Italian Primitivo, French Saint-Émilion Grand Cru, Chilean Cabernet, Champagne & Japanese Whisky.",
    ctaText: "Explore Wines",
  },
  "banner-2": {
    title: "FRENCH CHAMPAGNE, ITALIAN PROSECCO & JAPANESE WHISKY",
    subtitle:
      "Elevate every celebration with Victoire Champagne, Collalto Prosecco & Matsui The Kurayoshi.",
    ctaText: "View Champagne & Whisky",
  },
  "banner-3": {
    title: "CORPORATE GIFTING & LUXURY WINE GIFT BOXES",
    subtitle:
      "Bespoke gift sets tailored to your budget with full VAT invoicing & nationwide delivery.",
    ctaText: "View Gift Selection",
  },
  "banner-4": {
    title: "PRESTIGIOUS ITALIAN PRIMITIVO DI MANDURIA",
    subtitle:
      "Rich, full-bodied classics from Puglia — Colosseum, Roi Viola, 100 Essenza & Argivo Riserva.",
    ctaText: "Explore Italian Wine",
  },
  "banner-5": {
    title: "FRENCH SAINT-ÉMILION GRAND CRU",
    subtitle:
      "Classic Bordeaux châteaux crafted for VIP entertaining and fine wine collectors.",
    ctaText: "Explore French Wine",
  },
  "banner-6": {
    title: "JAPANESE WHISKY & SCOTTISH SINGLE MALT",
    subtitle:
      "Matsui Shuzo The Kurayoshi 12Y - 18Y, Sakura Cask & Glen Turner Highland.",
    ctaText: "Explore Spirits",
  },
  "banner-7": {
    title: "CHILEAN CABERNET SAUVIGNON COLLECTION",
    subtitle:
      "Esfuerzo Del Campo from everyday elegance to Gran Reserva & Family Reserva.",
    ctaText: "Explore Chilean Wine",
  },
};

const AUTO_SLIDE_MS = 5500;
const CLICK_COOLDOWN_MS = 550;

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
  const lastClickRef = useRef<number>(0);
  const t = DICT[lang];

  // Auto-advance resets cleanly every time `index` changes (including manual clicks)
  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setTimeout(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, AUTO_SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index, banners.length]);

  const changeSlide = useCallback(
    (getNextIndex: (prev: number) => number) => {
      const now = Date.now();
      if (now - lastClickRef.current < CLICK_COOLDOWN_MS) return;
      lastClickRef.current = now;
      setIndex((prev) => getNextIndex(prev));
    },
    []
  );

  if (!banners.length) return null;

  const hasImages = banners.some((b) => Boolean(b.imageUrl));

  return (
    <section className="relative overflow-hidden bg-[#1e0404] text-white select-none">
      {hasImages ? (
        <div className="relative h-[320px] w-full sm:h-[400px] md:h-[460px]">
          {banners.map((b, i) => {
            const isActive = i === index;
            const enCopy = lang === "en" ? EN_BANNERS[b.id] : undefined;
            const title = enCopy?.title || b.title;
            const subtitle = enCopy?.subtitle || b.subtitle;
            const ctaText = enCopy?.ctaText || b.ctaText;

            return (
              <div
                key={b.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  isActive
                    ? "z-[1] opacity-100 pointer-events-auto"
                    : "z-0 opacity-0 pointer-events-none"
                }`}
              >
                {b.imageUrl && (
                  <img
                    src={b.imageUrl}
                    alt={title}
                    className={`h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-out ${
                      isActive ? "scale-100" : "scale-[1.03]"
                    }`}
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

                <div className="absolute inset-0 flex items-center">
                  <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
                    <div
                      className={`max-w-xl transition-all duration-700 ease-out ${
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "translate-y-3 opacity-0"
                      }`}
                    >
                      <span className="inline-block rounded-full border border-amber-400/50 bg-black/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                        {brandName} • {t.heroBadge}
                      </span>
                      <h1 className="mt-3 text-xl font-extrabold leading-tight drop-shadow sm:text-3xl md:text-4xl">
                        {title}
                      </h1>
                      <p className="mt-2.5 text-xs leading-relaxed text-gray-200 drop-shadow sm:text-sm md:text-base">
                        {subtitle}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <Link
                          href={b.ctaHref}
                          className="rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-bold text-gray-950 shadow-lg transition hover:bg-amber-400 sm:text-sm"
                        >
                          {ctaText}
                        </Link>
                        <Link
                          href="/lien-he"
                          className="rounded-lg border border-white/40 bg-black/40 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-sm"
                        >
                          {t.contactConsult}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-amber-300/40 bg-black/25 p-8 text-center">
            <Wine className="h-12 w-12 text-amber-300/80" />
            <p className="mt-3 text-sm font-semibold text-amber-100">
              {t.bannerPlaceholder}
            </p>
          </div>
        </div>
      )}

      {banners.length > 1 && (
        <>
          <button
            type="button"
            onClick={() =>
              changeSlide((prev) => (prev - 1 + banners.length) % banners.length)
            }
            aria-label="Previous"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white backdrop-blur-sm transition hover:bg-black/75 active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => changeSlide((prev) => (prev + 1) % banners.length)}
            aria-label="Next"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white backdrop-blur-sm transition hover:bg-black/75 active:scale-95"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {banners.map((b, i) => (
              <button
                type="button"
                key={b.id}
                onClick={() => changeSlide(() => i)}
                aria-label={`Banner ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-amber-400" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
