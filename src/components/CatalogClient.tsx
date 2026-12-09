"use client";

import { useState, useMemo } from "react";
import { SlidersHorizontal, RotateCcw, Search } from "lucide-react";
import type { Product } from "@/types";
import { DICT, translateCountry, type Lang } from "@/lib/i18n";
import ProductCard from "./ProductCard";

interface Props {
  products: Product[];
  categorySlug: string;
  lang: Lang;
  initialQuery?: string;
  initialCountry?: string;
  initialType?: string;
  initialMinPrice?: number;
  initialMaxPrice?: number;
  initialMinVol?: number;
  initialMinAbv?: number;
}

export default function CatalogClient({
  products,
  categorySlug,
  lang,
  initialQuery = "",
  initialCountry = "",
  initialType = "",
  initialMinPrice,
  initialMaxPrice,
  initialMinVol,
  initialMinAbv,
}: Props) {
  const t = DICT[lang];
  const [search, setSearch] = useState(initialQuery);
  const [country, setCountry] = useState(initialCountry);
  const [wineType, setWineType] = useState(initialType);
  const [priceRange, setPriceRange] = useState<string>(() => {
    if (initialMaxPrice === 500000) return "under-500";
    if (initialMinPrice === 500000 && initialMaxPrice === 1000000) return "500-1000";
    if (initialMinPrice === 1000000 && initialMaxPrice === 2000000) return "1000-2000";
    if (initialMinPrice === 2000000) return "over-2000";
    return "";
  });
  const [volumeFilter, setVolumeFilter] = useState<string>(
    initialMinVol ? String(initialMinVol) : ""
  );
  const [minAbv, setMinAbv] = useState<string>(
    initialMinAbv ? String(initialMinAbv) : ""
  );
  const [sortBy, setSortBy] = useState<string>("default");
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  const countries = useMemo(
    () => Array.from(new Set(products.map((p) => p.country))).sort(),
    [products]
  );

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (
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

      if (wineType) {
        const wt = p.wineType.toLowerCase();
        if (wineType === "vang-do" && !wt.includes("vang đỏ")) return false;
        if (wineType === "vang-trang" && !wt.includes("vang trắng")) return false;
        if (wineType === "vang-ngot" && !wt.includes("ngọt")) return false;
        if (wineType === "organic" && !wt.includes("organic")) return false;
        if (wineType === "vang-no" && !wt.includes("champagne") && !wt.includes("vang nổ"))
          return false;
        if (wineType === "whisky" && !wt.includes("whisky")) return false;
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
    wineType,
    priceRange,
    volumeFilter,
    minAbv,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearch("");
    setCountry("");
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
        <div className="sticky top-24 space-y-5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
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
              <option value="vang-ngot">{lang === "en" ? "Sweet Wine" : "Vang ngọt"}</option>
              <option value="organic">{lang === "en" ? "Organic Wine" : "Vang Organic"}</option>
              <option value="vang-no">Champagne / Sparkling</option>
              <option value="whisky">Whisky / Spirits</option>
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
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
            <p className="text-sm font-semibold text-gray-700">
              {t.noProductsFound}
            </p>
            <button
              onClick={resetFilters}
              className="mt-3 rounded-lg bg-[#b30000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#880000]"
            >
              {t.clearFilterBtn}
            </button>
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
