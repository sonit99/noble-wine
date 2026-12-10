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
    <section className="mx-auto max-w-7xl px-4 pt-4">
      <div className="relative overflow-hidden rounded-2xl bg-[#140303] text-white shadow-lg select-none">
        {hasImages ? (
          <div className="relative aspect-[16/9] w-full sm:aspect-[2/1]">
            {banners.map((b, i) => {
              const isActive = i === index;
              const enCopy = lang === "en" ? EN_BANNERS[b.id] : undefined;
              const title = enCopy?.title || b.title;
              const subtitle = enCopy?.subtitle || b.subtitle;
              const ctaText = enCopy?.ctaText || b.ctaText;
              const isWide3to1 = b.imageUrl.endsWith("/3.png");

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
                      className={`h-full w-full ${
                        isWide3to1
                          ? "object-contain bg-[#140303]"
                          : "object-cover object-top"
                      }`}
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent" />

                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full px-5 sm:px-10 md:px-14">
                      <div
                        className={`max-w-lg transition-all duration-700 ease-out ${
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "translate-y-2 opacity-0"
                        }`}
                      >
                        <span className="hidden sm:inline-block rounded-full border border-amber-400/50 bg-black/45 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                          {brandName} • {t.heroBadge}
                        </span>
                        <h1 className="mt-2 text-base font-extrabold leading-snug drop-shadow sm:mt-3 sm:text-2xl md:text-3xl lg:text-4xl">
                          {title}
                        </h1>
                        <p className="mt-1.5 hidden text-xs leading-relaxed text-gray-200 drop-shadow sm:block sm:text-sm md:text-base">
                          {subtitle}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2.5 sm:mt-5 sm:gap-3">
                          <Link
                            href={b.ctaHref}
                            className="rounded-lg bg-amber-500 px-3.5 py-1.5 text-[11px] font-bold text-gray-950 shadow-lg transition hover:bg-amber-400 sm:px-5 sm:py-2.5 sm:text-sm"
                          >
                            {ctaText}
                          </Link>
                          <Link
                            href="/lien-he"
                            className="hidden sm:inline-block rounded-lg border border-white/40 bg-black/40 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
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
          <div className="px-4 py-12 md:py-16">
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
      </div>
    </section>
  );
}
