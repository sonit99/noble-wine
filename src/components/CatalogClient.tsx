"use client";

import { useState, useMemo, useEffect } from "react";
import { SlidersHorizontal, RotateCcw, Search, MessageCircle, Phone } from "lucide-react";
import type { Product } from "@/types";
import { DICT, translateCountry, type Lang } from "@/lib/i18n";
import ProductCard from "./ProductCard";

interface Props {
  products: Product[];
  categorySlug: string;
  lang: Lang;
  zaloUrl?: string;
  hotline?: string;
  initialQuery?: string;
  initialCountry?: string;
  initialType?: string;
  initialGrape?: string;
  initialMinPrice?: number;
  initialMaxPrice?: number;
  initialMinVol?: number;
  initialMinAbv?: number;
}

const WINE_CATEGORIES = new Set([
  "vang-y",
  "vang-phap",
  "vang-chile",
  "champagne-vang-no",
]);

const ALL_MENU_COUNTRIES = [
  "Ý",
  "Pháp",
  "Chile",
  "Tây Ban Nha",
  "Bồ Đào Nha",
  "Úc",
  "New Zealand",
  "Mỹ",
  "Argentina",
  "Nam Phi",
  "Đức",
  "Hungary",
  "Nga",
  "Việt Nam",
  "Nhật Bản",
  "Scotland",
  "Ireland",
  "Đài Loan",
  "Canada",
];

const ALL_MENU_GRAPES = [
  "Cabernet Sauvignon",
  "Merlot",
  "Carmenere",
  "Cabernet Franc",
  "Syrah",
  "Pinot Noir",
  "Primitivo",
  "Negroamaro",
  "Montepulciano",
  "Sangiovese",
  "Malbec",
  "Chardonnay",
  "Sauvignon Blanc",
  "Riesling",
  "Moscato",
];

function computePriceRange(min?: number, max?: number): string {
  if (max === 500000) return "under-500";
  if (min === 500000 && max === 1000000) return "500-1000";
  if (min === 1000000 && max === 2000000) return "1000-2000";
  if (min === 2000000) return "over-2000";
  return "";
}

export default function CatalogClient({
  products,
  categorySlug,
  lang,
  zaloUrl = "https://zalo.me/0914883779",
  hotline = "0914 883 779",
  initialQuery = "",
  initialCountry = "",
  initialType = "",
  initialGrape = "",
  initialMinPrice,
  initialMaxPrice,
  initialMinVol,
  initialMinAbv,
}: Props) {
  const t = DICT[lang];
  const [search, setSearch] = useState(initialQuery);
  const [country, setCountry] = useState(initialCountry);
  const [wineType, setWineType] = useState(initialType);
  const [grape, setGrape] = useState(initialGrape);
  const [priceRange, setPriceRange] = useState<string>(() =>
    computePriceRange(initialMinPrice, initialMaxPrice)
  );
  const [volumeFilter, setVolumeFilter] = useState<string>(
    initialMinVol ? String(initialMinVol) : ""
  );
  const [minAbv, setMinAbv] = useState<string>(
    initialMinAbv ? String(initialMinAbv) : ""
  );
  const [sortBy, setSortBy] = useState<string>("default");
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // Sync state when navigating between Mega-menu links
  useEffect(() => {
    setSearch(initialQuery);
    setCountry(initialCountry);
    setWineType(initialType);
    setGrape(initialGrape);
    setPriceRange(computePriceRange(initialMinPrice, initialMaxPrice));
    setVolumeFilter(initialMinVol ? String(initialMinVol) : "");
    setMinAbv(initialMinAbv ? String(initialMinAbv) : "");
  }, [
    categorySlug,
    initialQuery,
    initialCountry,
    initialType,
    initialGrape,
    initialMinPrice,
    initialMaxPrice,
    initialMinVol,
    initialMinAbv,
  ]);

  const countries = useMemo(() => {
    const set = new Set([...ALL_MENU_COUNTRIES, ...products.map((p) => p.country)]);
    return Array.from(set);
  }, [products]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (categorySlug === "ruou-vang") {
        if (!WINE_CATEGORIES.has(p.category)) return false;
      } else if (
        categorySlug !== "tat-ca" &&
        categorySlug !== "qua-tang" &&
        p.category !== categorySlug
      ) {
        return false;
      }

      if (categorySlug === "qua-tang" && p.price < 650000) {
        return false;
      }

      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.producer.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q) ||
          p.wineType.toLowerCase().includes(q) ||
          (p.grape && p.grape.toLowerCase().includes(q));
        if (!match) return false;
      }

      if (country && p.country !== country) return false;

      if (grape) {
        const g = (p.grape || "").toLowerCase();
        const n = p.name.toLowerCase();
        if (!g.includes(grape.toLowerCase()) && !n.includes(grape.toLowerCase())) {
          return false;
        }
      }

      if (wineType) {
        const wt = p.wineType.toLowerCase();
        if (wineType === "vang-do" && !wt.includes("vang đỏ")) return false;
        if (wineType === "vang-trang" && !wt.includes("vang trắng")) return false;
        if (wineType === "vang-hong" && !wt.includes("hồng") && !wt.includes("rose"))
          return false;
        if (wineType === "vang-ngot" && !wt.includes("ngọt")) return false;
        if (wineType === "champagne" && !wt.includes("champagne")) return false;
        if (wineType === "vang-no" && !wt.includes("champagne") && !wt.includes("vang nổ"))
          return false;
        if (wineType === "cuong-hoa" && !wt.includes("cường hóa")) return false;
        if (wineType === "khong-do" && p.abv > 0.5) return false;
        if (wineType === "vang-tuoi" && !wt.includes("tươi")) return false;
        if (wineType === "organic" && !wt.includes("organic")) return false;
        if (wineType === "whisky" && !wt.includes("whisky")) return false;
        if (wineType === "single-malt" && !wt.includes("single malt")) return false;
        if (wineType === "cognac" && !wt.includes("cognac")) return false;
        if (wineType === "brandy" && !wt.includes("brandy")) return false;
        if (wineType === "vodka" && !wt.includes("vodka")) return false;
        if (wineType === "gin" && !wt.includes("gin")) return false;
        if (wineType === "rum" && !wt.includes("rum")) return false;
        if (wineType === "tequila" && !wt.includes("tequila")) return false;
        if (wineType === "sake" && !wt.includes("sake")) return false;
      }

      if (priceRange === "under-500" && p.price >= 500000) return false;
      if (priceRange === "500-1000" && (p.price < 500000 || p.price > 1000000))
        return false;
      if (priceRange === "1000-2000" && (p.price < 1000000 || p.price > 2000000))
        return false;
      if (priceRange === "over-2000" && p.price <= 2000000) return false;

      if (volumeFilter === "1500" && p.volume < 1500) return false;
      if (volumeFilter === "750" && p.volume !== 750) return false;
      if (volumeFilter === "700" && p.volume !== 700) return false;

      if (minAbv && p.abv < Number(minAbv)) return false;

      return true;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "abv-desc") {
      list = [...list].sort((a, b) => b.abv - a.abv);
    }

    return list;
  }, [
    products,
    categorySlug,
    search,
    country,
    grape,
    wineType,
    priceRange,
    volumeFilter,
    minAbv,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearch("");
    setCountry("");
    setGrape("");
    setWineType("");
    setPriceRange("");
    setVolumeFilter("");
    setMinAbv("");
    setSortBy("default");
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="flex items-center justify-between lg:hidden">
        <button
          onClick={() => setShowMobileFilter(!showMobileFilter)}
          className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm font-semibold text-gray-800"
        >
          <SlidersHorizontal className="h-4 w-4 text-[#b30000]" />
          <span>{t.filterMobileBtn}</span>
        </button>
        <span className="text-xs font-medium text-gray-600">
          {filtered.length} {t.productsUnit}
        </span>
      </div>

      <aside
        className={`lg:col-span-3 ${
          showMobileFilter ? "block" : "hidden lg:block"
        }`}
      >
        <div className="sticky top-24 space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase text-gray-900">
              <SlidersHorizontal className="h-4 w-4 text-[#b30000]" />
              <span>{t.filterTitle}</span>
            </h2>
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-[#b30000]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.resetFilter}</span>
            </button>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-gray-700">
              {t.keywordLabel}
            </label>
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.keywordPlaceholder}
                className="w-full rounded-lg border border-gray-300 py-1.5 pl-8 pr-3 text-xs focus:border-[#b30000] focus:outline-none"
              />
              <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-gray-400" />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-gray-700">
              {t.originLabel}
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs focus:border-[#b30000] focus:outline-none"
            >
              <option value="">{t.allCountries}</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {translateCountry(c, lang)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-gray-700">
              {t.typeLabel}
            </label>
            <select
              value={wineType}
              onChange={(e) => setWineType(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs focus:border-[#b30000] focus:outline-none"
            >
              <option value="">{t.allTypes}</option>
              <option value="vang-do">{lang === "en" ? "Red Wine" : "Vang đỏ"}</option>
              <option value="vang-trang">{lang === "en" ? "White Wine" : "Vang trắng"}</option>
              <option value="vang-hong">{lang === "en" ? "Rosé Wine" : "Vang hồng"}</option>
              <option value="vang-ngot">{lang === "en" ? "Sweet Wine" : "Vang ngọt"}</option>
              <option value="champagne">Champagne</option>
              <option value="vang-no">{lang === "en" ? "Sparkling Wine" : "Vang nổ"}</option>
              <option value="organic">{lang === "en" ? "Organic Wine" : "Vang Organic"}</option>
              <option value="single-malt">Single Malt Whisky</option>
              <option value="whisky">Whisky</option>
              <option value="cognac">Cognac</option>
              <option value="brandy">Brandy</option>
              <option value="vodka">Vodka</option>
              <option value="gin">Gin</option>
              <option value="rum">Rum</option>
              <option value="tequila">Tequila</option>
              <option value="sake">Sake</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-gray-700">
              {t.grapeLabel}
            </label>
            <select
              value={grape}
              onChange={(e) => setGrape(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs focus:border-[#b30000] focus:outline-none"
            >
              <option value="">{t.allGrapes}</option>
              {ALL_MENU_GRAPES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-gray-700">
              {t.priceLabel}
            </label>
            <div className="space-y-1.5 text-xs">
              {[
                { val: "", label: t.allPrices },
                { val: "under-500", label: t.under500 },
                { val: "500-1000", label: t.p500to1m },
                { val: "1000-2000", label: t.p1mto2m },
                { val: "over-2000", label: t.over2m },
              ].map((opt) => (
                <label
                  key={opt.val}
                  className="flex cursor-pointer items-center gap-2 text-gray-700"
                >
                  <input
                    type="radio"
                    name="priceRange"
                    checked={priceRange === opt.val}
                    onChange={() => setPriceRange(opt.val)}
                    className="accent-[#b30000]"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-gray-700">
              {t.volumeLabel}
            </label>
            <select
              value={volumeFilter}
              onChange={(e) => setVolumeFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs focus:border-[#b30000] focus:outline-none"
            >
              <option value="">{t.allVolumes}</option>
              <option value="750">{t.vol750}</option>
              <option value="700">{t.vol700}</option>
              <option value="1500">{t.volLarge}</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-gray-700">
              {t.abvLabel}
            </label>
            <select
              value={minAbv}
              onChange={(e) => setMinAbv(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs focus:border-[#b30000] focus:outline-none"
            >
              <option value="">{t.allAbv}</option>
              <option value="14">{t.abv14}</option>
              <option value="15">{t.abv15}</option>
              <option value="40">{t.abv40}</option>
            </select>
          </div>
        </div>
      </aside>

      <div className="lg:col-span-9">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white px-4 py-2.5">
          <div className="text-xs text-gray-600">
            {t.showing} <strong className="text-gray-900">{filtered.length}</strong>{" "}
            {t.productsUnit}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">{t.sortLabel}</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded border border-gray-300 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-800 focus:border-[#b30000] focus:outline-none"
            >
              <option value="default">{t.sortDefault}</option>
              <option value="price-asc">{t.sortAsc}</option>
              <option value="price-desc">{t.sortDesc}</option>
              <option value="abv-desc">{t.sortAbv}</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <p className="text-sm font-bold text-gray-800">{t.noProductsFound}</p>
            <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-gray-600">
              {t.emptyCategorySub}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href={zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0068ff] px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t.chatZalo}</span>
              </a>
              <a
                href={`tel:${hotline.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#b30000] px-4 py-2 text-xs font-bold text-white hover:bg-[#880000]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{hotline}</span>
              </a>
              <button
                onClick={resetFilters}
                className="rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100"
              >
                {t.clearFilterBtn}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} lang={lang} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
