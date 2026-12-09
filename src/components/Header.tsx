"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Phone,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Wine,
  Settings,
  Globe,
} from "lucide-react";
import type { Product, SiteConfig } from "@/types";
import { formatPrice } from "@/lib/format";
import { DICT, CATEGORY_LABELS_I18N, getCompanyName, type Lang } from "@/lib/i18n";

interface Props {
  config: SiteConfig;
  products: Product[];
  lang: Lang;
}

export default function Header({ config, products, lang }: Props) {
  const router = useRouter();
  const t = DICT[lang];
  const catLabels = CATEGORY_LABELS_I18N[lang];

  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const switchLang = (next: Lang) => {
    if (next === lang) return;
    document.cookie = `noble_lang=${next}; path=/; max-age=31536000; SameSite=Lax`;
    router.refresh();
  };

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.producer.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q) ||
          (p.grape && p.grape.toLowerCase().includes(q)) ||
          p.wineType.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query, products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setShowDropdown(false);
    router.push(`/danh-muc/tat-ca?q=${encodeURIComponent(query.trim())}`);
  };

  const navItems =
    lang === "en"
      ? [
          { label: t.home, href: "/" },
          {
            label: catLabels["vang-y"],
            href: "/danh-muc/vang-y",
            children: [
              { label: "All Italian Wines (24)", href: "/danh-muc/vang-y" },
              {
                label: "Italian Red (Primitivo / Negroamaro)",
                href: "/danh-muc/vang-y?type=vang-do",
              },
              {
                label: "White & Sweet Moscato",
                href: "/danh-muc/vang-y?type=vang-trang",
              },
              { label: "Organic Italian Wines", href: "/danh-muc/vang-y?q=Organic" },
              {
                label: "Large Format 1500ml - 3000ml",
                href: "/danh-muc/vang-y?minVol=1500",
              },
            ],
          },
          {
            label: catLabels["vang-phap"],
            href: "/danh-muc/vang-phap",
            children: [
              { label: "All French Wines (6)", href: "/danh-muc/vang-phap" },
              {
                label: "Saint-Émilion Grand Cru",
                href: "/danh-muc/vang-phap?q=Grand+Cru",
              },
              {
                label: "French Wines Under 1M",
                href: "/danh-muc/vang-phap?maxPrice=1000000",
              },
            ],
          },
          {
            label: catLabels["vang-chile"],
            href: "/danh-muc/vang-chile",
            children: [
              { label: "All Chilean Wines (5)", href: "/danh-muc/vang-chile" },
              {
                label: "Cabernet Sauvignon Reserva / Gran Reserva",
                href: "/danh-muc/vang-chile",
              },
            ],
          },
          {
            label: catLabels["champagne-vang-no"],
            href: "/danh-muc/champagne-vang-no",
            children: [
              {
                label: "All Champagne & Sparkling (6)",
                href: "/danh-muc/champagne-vang-no",
              },
              {
                label: "Victoire Champagne (France)",
                href: "/danh-muc/champagne-vang-no?country=Ph%C3%A1p",
              },
              {
                label: "Collalto Prosecco (Italy)",
                href: "/danh-muc/champagne-vang-no?country=%C3%9D",
              },
            ],
          },
          {
            label: catLabels["ruou-manh"],
            href: "/danh-muc/ruou-manh",
            children: [
              { label: "All Spirits & Whisky (7)", href: "/danh-muc/ruou-manh" },
              {
                label: "Japanese Whisky (Matsui / Kurayoshi)",
                href: "/danh-muc/ruou-manh?country=Nh%E1%BA%ADt+B%E1%BA%A3n",
              },
              {
                label: "Scotch Single Malt (Glen Turner)",
                href: "/danh-muc/ruou-manh?country=Scotland",
              },
            ],
          },
          { label: t.gifts, href: "/danh-muc/qua-tang" },
          { label: t.news, href: "/tin-tuc" },
          { label: t.stores, href: "/lien-he" },
        ]
      : [
          { label: t.home, href: "/" },
          {
            label: catLabels["vang-y"],
            href: "/danh-muc/vang-y",
            children: [
              { label: "Tất cả Vang Ý (24)", href: "/danh-muc/vang-y" },
              {
                label: "Vang Đỏ Ý (Primitivo / Negroamaro)",
                href: "/danh-muc/vang-y?type=vang-do",
              },
              {
                label: "Vang Trắng & Vang Ngọt Moscato",
                href: "/danh-muc/vang-y?type=vang-trang",
              },
              { label: "Vang Ý Organic", href: "/danh-muc/vang-y?q=Organic" },
              {
                label: "Chai lớn 1500ml - 3000ml",
                href: "/danh-muc/vang-y?minVol=1500",
              },
            ],
          },
          {
            label: catLabels["vang-phap"],
            href: "/danh-muc/vang-phap",
            children: [
              { label: "Tất cả Vang Pháp (6)", href: "/danh-muc/vang-phap" },
              {
                label: "Saint-Émilion Grand Cru",
                href: "/danh-muc/vang-phap?q=Grand+Cru",
              },
              {
                label: "Vang Pháp dưới 1 triệu",
                href: "/danh-muc/vang-phap?maxPrice=1000000",
              },
            ],
          },
          {
            label: catLabels["vang-chile"],
            href: "/danh-muc/vang-chile",
            children: [
              { label: "Tất cả Vang Chile (5)", href: "/danh-muc/vang-chile" },
              {
                label: "Cabernet Sauvignon Reserva / Gran Reserva",
                href: "/danh-muc/vang-chile",
              },
            ],
          },
          {
            label: catLabels["champagne-vang-no"],
            href: "/danh-muc/champagne-vang-no",
            children: [
              {
                label: "Tất cả Champagne & Vang Nổ (6)",
                href: "/danh-muc/champagne-vang-no",
              },
              {
                label: "Victoire Champagne Pháp",
                href: "/danh-muc/champagne-vang-no?country=Ph%C3%A1p",
              },
              {
                label: "Collalto Prosecco Ý",
                href: "/danh-muc/champagne-vang-no?country=%C3%9D",
              },
            ],
          },
          {
            label: catLabels["ruou-manh"],
            href: "/danh-muc/ruou-manh",
            children: [
              { label: "Tất cả Rượu Mạnh (7)", href: "/danh-muc/ruou-manh" },
              {
                label: "Whisky Nhật Bản (Matsui / Kurayoshi)",
                href: "/danh-muc/ruou-manh?country=Nh%E1%BA%ADt+B%E1%BA%A3n",
              },
              {
                label: "Single Malt Scotland (Glen Turner)",
                href: "/danh-muc/ruou-manh?country=Scotland",
              },
            ],
          },
          { label: t.gifts, href: "/danh-muc/qua-tang" },
          { label: t.news, href: "/tin-tuc" },
          { label: t.stores, href: "/lien-he" },
        ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Top Info Bar */}
      <div className="bg-[#450000] text-xs text-gray-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline font-medium text-amber-200">
              {getCompanyName(config, lang)} — {t.taxNote}
            </span>
            <span className="sm:hidden font-medium text-amber-200">
              {config.brandName} — {t.taglineShort}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/lien-he"
              className="hidden md:flex items-center gap-1 hover:text-white"
            >
              <MapPin className="h-3.5 w-3.5 text-amber-300" />
              <span>{t.showroomLocations}</span>
            </Link>

            {/* Language Switcher VI | EN */}
            <div className="flex items-center overflow-hidden rounded border border-white/20 bg-black/25 text-[11px] font-bold">
              <Globe className="ml-1.5 mr-1 h-3 w-3 text-amber-300" />
              <button
                type="button"
                onClick={() => switchLang("vi")}
                className={`px-2 py-0.5 transition ${
                  lang === "vi"
                    ? "bg-[#b30000] text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => switchLang("en")}
                className={`px-2 py-0.5 transition ${
                  lang === "en"
                    ? "bg-[#b30000] text-white"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href="/admin"
              className="flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-[11px] text-amber-200 hover:bg-white/20"
            >
              <Settings className="h-3 w-3" />
              <span>{t.admin}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg border border-gray-200 p-2 text-gray-700 lg:hidden"
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          {config.logoUrl ? (
            <div className="flex items-center gap-2.5">
              <img
                src={config.logoUrl}
                alt={config.brandName}
                className="h-12 w-12 rounded-full object-contain bg-white"
              />
              <div className="hidden sm:block leading-tight">
                <div className="text-base font-extrabold tracking-wider text-[#b30000]">
                  {config.brandName}
                </div>
                <div className="text-[10px] font-medium text-gray-500">
                  {t.taglineShort}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 rounded-lg border border-dashed border-[#b30000]/50 bg-[#fff0f0]/60 px-3 py-1.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#b30000] bg-white text-[#b30000]">
                <Wine className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <div className="text-base font-extrabold tracking-wider text-[#b30000]">
                  {config.brandName}
                </div>
                <div className="text-[10px] font-medium text-gray-500">
                  Logo Placeholder
                </div>
              </div>
            </div>
          )}
        </Link>

        {/* Search Bar */}
        <div ref={searchRef} className="relative hidden flex-1 max-w-xl md:block">
          <form onSubmit={handleSearchSubmit} className="flex">
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-l-lg border border-gray-300 bg-gray-50 px-4 py-2 text-sm text-gray-900 focus:border-[#b30000] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-r-lg bg-[#b30000] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#880000]"
            >
              <Search className="h-4 w-4" />
              <span>{t.searchBtn}</span>
            </button>
          </form>

          {showDropdown && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xl">
              {suggestions.map((item) => (
                <Link
                  key={item.id}
                  href={`/san-pham/${item.slug}`}
                  onClick={() => setShowDropdown(false)}
                  className="flex items-center justify-between border-b border-gray-100 px-4 py-2.5 hover:bg-[#fff0f0]/60 last:border-b-0"
                >
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      {item.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {catLabels[item.category] || item.categoryLabel} • {item.abv}% •{" "}
                      {item.volume}ml
                    </div>
                  </div>
                  <div className="shrink-0 pl-3 text-sm font-bold text-[#b30000]">
                    {formatPrice(item.price)}
                  </div>
                </Link>
              ))}
              <button
                onClick={handleSearchSubmit}
                className="block w-full bg-gray-50 py-2 text-center text-xs font-semibold text-[#b30000] hover:bg-gray-100"
              >
                {t.viewAllSearch} &ldquo;{query}&rdquo;
              </button>
            </div>
          )}
        </div>

        {/* Hotline CTA */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${config.hotline1.replace(/\s+/g, "")}`}
            className="flex items-center gap-2 rounded-lg border border-[#b30000]/20 bg-[#fff0f0] px-3 py-1.5 text-left transition hover:bg-[#b30000] hover:text-white group"
          >
            <Phone className="h-5 w-5 text-[#b30000] group-hover:text-white" />
            <div className="leading-tight">
              <div className="text-[10px] font-medium text-gray-600 group-hover:text-amber-100">
                {t.hotlineLabel}
              </div>
              <div className="text-sm font-bold text-[#b30000] group-hover:text-white">
                {config.hotline1}
              </div>
            </div>
          </a>
          <a
            href={config.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 rounded-lg bg-[#0068ff] px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700"
          >
            <span>{t.chatZalo}</span>
          </a>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="border-t border-gray-100 px-4 py-2 md:hidden">
        <form onSubmit={handleSearchSubmit} className="flex">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchMobilePlaceholder}
            className="w-full rounded-l-lg border border-gray-300 bg-gray-50 px-3 py-1.5 text-sm focus:border-[#b30000] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-r-lg bg-[#b30000] px-3.5 text-white"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Desktop Mega-Menu */}
      <nav className="hidden bg-[#b30000] text-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center px-4">
          {navItems.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className="flex items-center gap-1 whitespace-nowrap px-3 py-3 text-[12px] font-semibold uppercase tracking-wide transition hover:bg-[#880000]"
              >
                <span>{item.label}</span>
                {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-80" />}
              </Link>

              {item.children && (
                <div className="invisible absolute left-0 top-full z-50 min-w-[260px] border-t-2 border-amber-400 bg-white py-2 text-gray-800 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                  {item.children.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      className="block px-4 py-2 text-sm font-medium hover:bg-[#fff0f0] hover:text-[#b30000]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-[#fff0f0] hover:text-[#b30000]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
