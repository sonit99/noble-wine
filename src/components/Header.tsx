"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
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

interface SubLink {
  label: string;
  href: string;
}

interface MegaColumn {
  heading: string;
  items: SubLink[];
}

interface NavItem {
  label: string;
  href: string;
  megaColumns?: MegaColumn[];
  children?: SubLink[];
}

export default function Header({ config, products, lang }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const t = DICT[lang];
  const catLabels = CATEGORY_LABELS_I18N[lang];

  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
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

  const navItems: NavItem[] =
    lang === "en"
      ? [
        { label: t.home, href: "/" },
        { label: t.aboutUs, href: "/chinh-sach/gioi-thieu" },
        {
          label: t.wines,
          href: "/danh-muc/ruou-vang",
          megaColumns: [
            {
              heading: "BY TYPE",
              items: [
                { label: "Red Wine", href: "/danh-muc/ruou-vang?type=vang-do" },
                { label: "White Wine", href: "/danh-muc/ruou-vang?type=vang-trang" },
                { label: "Rosé Wine", href: "/danh-muc/ruou-vang?type=vang-hong" },
                { label: "Sweet Wine", href: "/danh-muc/ruou-vang?type=vang-ngot" },
                { label: "Champagne", href: "/danh-muc/ruou-vang?type=champagne" },
                { label: "Sparkling Wine", href: "/danh-muc/ruou-vang?type=vang-no" },
                { label: "Fortified Wine", href: "/danh-muc/ruou-vang?type=cuong-hoa" },
                { label: "Non-Alcoholic Wine (0%)", href: "/danh-muc/ruou-vang?type=khong-do" },
                { label: "Fresh Wine", href: "/danh-muc/ruou-vang?type=vang-tuoi" },
              ],
            },
            {
              heading: "BY ORIGIN",
              items: [
                { label: "Italian Wine", href: "/danh-muc/ruou-vang?country=%C3%9D" },
                { label: "French Wine", href: "/danh-muc/ruou-vang?country=Ph%C3%A1p" },
                { label: "Chilean Wine", href: "/danh-muc/ruou-vang?country=Chile" },
                { label: "Spanish Wine", href: "/danh-muc/ruou-vang?country=T%C3%A2y+Ban+Nha" },
                { label: "Portuguese Wine", href: "/danh-muc/ruou-vang?country=B%E1%BB%93+%C4%90%C3%A0o+Nha" },
                { label: "Australian Wine", href: "/danh-muc/ruou-vang?country=%C3%9Ac" },
                { label: "New Zealand Wine", href: "/danh-muc/ruou-vang?country=New+Zealand" },
                { label: "American Wine", href: "/danh-muc/ruou-vang?country=M%E1%BB%B9" },
                { label: "Argentine Wine", href: "/danh-muc/ruou-vang?country=Argentina" },
                { label: "South African Wine", href: "/danh-muc/ruou-vang?country=Nam+Phi" },
                { label: "German Wine", href: "/danh-muc/ruou-vang?country=%C4%90%E1%BB%A9c" },
                { label: "Hungarian Wine", href: "/danh-muc/ruou-vang?country=Hungary" },
                { label: "Russian Wine", href: "/danh-muc/ruou-vang?country=Nga" },
                { label: "Vietnamese Wine", href: "/danh-muc/ruou-vang?country=Vi%E1%BB%87t+Nam" },
              ],
            },
            {
              heading: "GRAPE VARIETIES",
              items: [
                { label: "Cabernet Sauvignon", href: "/danh-muc/ruou-vang?grape=Cabernet+Sauvignon" },
                { label: "Merlot", href: "/danh-muc/ruou-vang?grape=Merlot" },
                { label: "Carmenere", href: "/danh-muc/ruou-vang?grape=Carmenere" },
                { label: "Cabernet Franc", href: "/danh-muc/ruou-vang?grape=Cabernet+Franc" },
                { label: "Syrah", href: "/danh-muc/ruou-vang?grape=Syrah" },
                { label: "Pinot Noir", href: "/danh-muc/ruou-vang?grape=Pinot+Noir" },
                { label: "Primitivo", href: "/danh-muc/ruou-vang?grape=Primitivo" },
                { label: "Negroamaro", href: "/danh-muc/ruou-vang?grape=Negroamaro" },
                { label: "Montepulciano", href: "/danh-muc/ruou-vang?grape=Montepulciano" },
                { label: "Sangiovese", href: "/danh-muc/ruou-vang?grape=Sangiovese" },
                { label: "Malbec", href: "/danh-muc/ruou-vang?grape=Malbec" },
                { label: "Chardonnay", href: "/danh-muc/ruou-vang?grape=Chardonnay" },
                { label: "Sauvignon Blanc", href: "/danh-muc/ruou-vang?grape=Sauvignon+Blanc" },
                { label: "Riesling", href: "/danh-muc/ruou-vang?grape=Riesling" },
                { label: "Moscato", href: "/danh-muc/ruou-vang?grape=Moscato" },
              ],
            },
          ],
        },
        {
          label: t.spirits,
          href: "/danh-muc/ruou-manh",
          megaColumns: [
            {
              heading: "BY TYPE",
              items: [
                { label: "Single Malt Whisky", href: "/danh-muc/ruou-manh?type=single-malt" },
                { label: "Pure Malt Whisky", href: "/danh-muc/ruou-manh?q=Pure+Malt" },
                { label: "Blended Whisky", href: "/danh-muc/ruou-manh?q=Blended" },
                { label: "Cognac", href: "/danh-muc/ruou-manh?type=cognac" },
                { label: "Brandy", href: "/danh-muc/ruou-manh?type=brandy" },
                { label: "Vodka", href: "/danh-muc/ruou-manh?type=vodka" },
                { label: "Gin", href: "/danh-muc/ruou-manh?type=gin" },
                { label: "Rum", href: "/danh-muc/ruou-manh?type=rum" },
                { label: "Tequila", href: "/danh-muc/ruou-manh?type=tequila" },
                { label: "Sake", href: "/danh-muc/ruou-manh?type=sake" },
              ],
            },
            {
              heading: "BY ORIGIN",
              items: [
                { label: "Japanese Whisky", href: "/danh-muc/ruou-manh?country=Nh%E1%BA%ADt+B%E1%BA%A3n" },
                { label: "Scotch Whisky", href: "/danh-muc/ruou-manh?country=Scotland" },
                { label: "French Spirits", href: "/danh-muc/ruou-manh?country=Ph%C3%A1p" },
                { label: "American Whiskey", href: "/danh-muc/ruou-manh?country=M%E1%BB%B9" },
                { label: "Irish Whiskey", href: "/danh-muc/ruou-manh?country=Ireland" },
                { label: "Taiwanese Whisky", href: "/danh-muc/ruou-manh?country=%C4%90%C3%A0i+Loan" },
                { label: "Australian Whisky", href: "/danh-muc/ruou-manh?country=%C3%9Ac" },
                { label: "Canadian Whisky", href: "/danh-muc/ruou-manh?country=Canada" },
              ],
            },
            {
              heading: "FEATURED BRANDS",
              items: [
                { label: "Matsui / The Kurayoshi", href: "/danh-muc/ruou-manh?q=Matsui" },
                { label: "Glen Turner", href: "/danh-muc/ruou-manh?q=Glen+Turner" },
                { label: "Macallan", href: "/danh-muc/ruou-manh?q=Macallan" },
                { label: "Chivas Regal", href: "/danh-muc/ruou-manh?q=Chivas" },
                { label: "Johnnie Walker", href: "/danh-muc/ruou-manh?q=Johnnie+Walker" },
                { label: "Hibiki", href: "/danh-muc/ruou-manh?q=Hibiki" },
                { label: "Yamazaki", href: "/danh-muc/ruou-manh?q=Yamazaki" },
                { label: "Hennessy", href: "/danh-muc/ruou-manh?q=Hennessy" },
                { label: "Rémy Martin", href: "/danh-muc/ruou-manh?q=Remy" },
                { label: "Martell", href: "/danh-muc/ruou-manh?q=Martell" },
              ],
            },
          ],
        },
        {
          label: t.accessories,
          href: "/danh-muc/phu-kien",
          children: [
            { label: "Decanter", href: "/danh-muc/phu-kien?q=Decanter" },
            { label: "Wine Glasses", href: "/danh-muc/phu-kien?q=Ly" },
            { label: "Wine Coolers", href: "/danh-muc/phu-kien?q=T%E1%BB%A7" },
            { label: "Other Accessories", href: "/danh-muc/phu-kien" },
          ],
        },
        { label: t.gifts, href: "/danh-muc/qua-tang" },
        { label: t.news, href: "/tin-tuc" },
        { label: t.stores, href: "/lien-he" },
      ]
      : [
        { label: t.home, href: "/" },
        { label: t.aboutUs, href: "/chinh-sach/gioi-thieu" },
        {
          label: t.wines,
          href: "/danh-muc/ruou-vang",
          megaColumns: [
            {
              heading: "PHÂN LOẠI",
              items: [
                { label: "Rượu vang Đỏ", href: "/danh-muc/ruou-vang?type=vang-do" },
                { label: "Rượu vang Trắng", href: "/danh-muc/ruou-vang?type=vang-trang" },
                { label: "Rượu vang Hồng", href: "/danh-muc/ruou-vang?type=vang-hong" },
                { label: "Rượu vang Ngọt", href: "/danh-muc/ruou-vang?type=vang-ngot" },
                { label: "Rượu Champagne", href: "/danh-muc/ruou-vang?type=champagne" },
                { label: "Rượu vang Nổ", href: "/danh-muc/ruou-vang?type=vang-no" },
                { label: "Rượu vang Cường Hóa", href: "/danh-muc/ruou-vang?type=cuong-hoa" },
                { label: "Rượu vang 0 độ", href: "/danh-muc/ruou-vang?type=khong-do" },
                { label: "Vang Tươi", href: "/danh-muc/ruou-vang?type=vang-tuoi" },
              ],
            },
            {
              heading: "XUẤT XỨ",
              items: [
                { label: "Rượu vang Ý", href: "/danh-muc/ruou-vang?country=%C3%9D" },
                { label: "Rượu vang Pháp", href: "/danh-muc/ruou-vang?country=Ph%C3%A1p" },
                { label: "Rượu vang Chile", href: "/danh-muc/ruou-vang?country=Chile" },
                { label: "Rượu vang Tây Ban Nha", href: "/danh-muc/ruou-vang?country=T%C3%A2y+Ban+Nha" },
                { label: "Rượu vang Bồ Đào Nha", href: "/danh-muc/ruou-vang?country=B%E1%BB%93+%C4%90%C3%A0o+Nha" },
                { label: "Rượu vang Úc", href: "/danh-muc/ruou-vang?country=%C3%9Ac" },
                { label: "Rượu vang New Zealand", href: "/danh-muc/ruou-vang?country=New+Zealand" },
                { label: "Rượu vang Mỹ", href: "/danh-muc/ruou-vang?country=M%E1%BB%B9" },
                { label: "Rượu vang Argentina", href: "/danh-muc/ruou-vang?country=Argentina" },
                { label: "Rượu vang Nam Phi", href: "/danh-muc/ruou-vang?country=Nam+Phi" },
                { label: "Rượu vang Đức", href: "/danh-muc/ruou-vang?country=%C4%90%E1%BB%A9c" },
                { label: "Rượu vang Hungary", href: "/danh-muc/ruou-vang?country=Hungary" },
                { label: "Rượu vang Nga", href: "/danh-muc/ruou-vang?country=Nga" },
                { label: "Rượu vang Việt Nam", href: "/danh-muc/ruou-vang?country=Vi%E1%BB%87t+Nam" },
              ],
            },
            {
              heading: "GIỐNG NHO",
              items: [
                { label: "Cabernet Sauvignon", href: "/danh-muc/ruou-vang?grape=Cabernet+Sauvignon" },
                { label: "Merlot", href: "/danh-muc/ruou-vang?grape=Merlot" },
                { label: "Carmenere", href: "/danh-muc/ruou-vang?grape=Carmenere" },
                { label: "Cabernet Franc", href: "/danh-muc/ruou-vang?grape=Cabernet+Franc" },
                { label: "Syrah", href: "/danh-muc/ruou-vang?grape=Syrah" },
                { label: "Pinot Noir", href: "/danh-muc/ruou-vang?grape=Pinot+Noir" },
                { label: "Primitivo", href: "/danh-muc/ruou-vang?grape=Primitivo" },
                { label: "Negroamaro", href: "/danh-muc/ruou-vang?grape=Negroamaro" },
                { label: "Montepulciano", href: "/danh-muc/ruou-vang?grape=Montepulciano" },
                { label: "Sangiovese", href: "/danh-muc/ruou-vang?grape=Sangiovese" },
                { label: "Malbec", href: "/danh-muc/ruou-vang?grape=Malbec" },
                { label: "Chardonnay", href: "/danh-muc/ruou-vang?grape=Chardonnay" },
                { label: "Sauvignon Blanc", href: "/danh-muc/ruou-vang?grape=Sauvignon+Blanc" },
                { label: "Riesling", href: "/danh-muc/ruou-vang?grape=Riesling" },
                { label: "Moscato", href: "/danh-muc/ruou-vang?grape=Moscato" },
              ],
            },
          ],
        },
        {
          label: t.spirits,
          href: "/danh-muc/ruou-manh",
          megaColumns: [
            {
              heading: "PHÂN LOẠI",
              items: [
                { label: "Single Malt Whisky", href: "/danh-muc/ruou-manh?type=single-malt" },
                { label: "Pure Malt Whisky", href: "/danh-muc/ruou-manh?q=Pure+Malt" },
                { label: "Blended Whisky", href: "/danh-muc/ruou-manh?q=Blended" },
                { label: "Cognac", href: "/danh-muc/ruou-manh?type=cognac" },
                { label: "Brandy", href: "/danh-muc/ruou-manh?type=brandy" },
                { label: "Vodka", href: "/danh-muc/ruou-manh?type=vodka" },
                { label: "Gin", href: "/danh-muc/ruou-manh?type=gin" },
                { label: "Rum", href: "/danh-muc/ruou-manh?type=rum" },
                { label: "Tequila", href: "/danh-muc/ruou-manh?type=tequila" },
                { label: "Rượu Sake", href: "/danh-muc/ruou-manh?type=sake" },
              ],
            },
            {
              heading: "XUẤT XỨ",
              items: [
                { label: "Whisky Nhật Bản", href: "/danh-muc/ruou-manh?country=Nh%E1%BA%ADt+B%E1%BA%A3n" },
                { label: "Whisky Scotland", href: "/danh-muc/ruou-manh?country=Scotland" },
                { label: "Rượu mạnh Pháp", href: "/danh-muc/ruou-manh?country=Ph%C3%A1p" },
                { label: "Whisky Mỹ", href: "/danh-muc/ruou-manh?country=M%E1%BB%B9" },
                { label: "Whisky Ireland", href: "/danh-muc/ruou-manh?country=Ireland" },
                { label: "Whisky Đài Loan", href: "/danh-muc/ruou-manh?country=%C4%90%C3%A0i+Loan" },
                { label: "Whisky Úc", href: "/danh-muc/ruou-manh?country=%C3%9Ac" },
                { label: "Whisky Canada", href: "/danh-muc/ruou-manh?country=Canada" },
              ],
            },
            {
              heading: "THƯƠNG HIỆU",
              items: [
                { label: "Matsui / The Kurayoshi", href: "/danh-muc/ruou-manh?q=Matsui" },
                { label: "Glen Turner", href: "/danh-muc/ruou-manh?q=Glen+Turner" },
                { label: "Macallan", href: "/danh-muc/ruou-manh?q=Macallan" },
                { label: "Chivas Regal", href: "/danh-muc/ruou-manh?q=Chivas" },
                { label: "Johnnie Walker", href: "/danh-muc/ruou-manh?q=Johnnie+Walker" },
                { label: "Hibiki", href: "/danh-muc/ruou-manh?q=Hibiki" },
                { label: "Yamazaki", href: "/danh-muc/ruou-manh?q=Yamazaki" },
                { label: "Hennessy", href: "/danh-muc/ruou-manh?q=Hennessy" },
                { label: "Rémy Martin", href: "/danh-muc/ruou-manh?q=Remy" },
                { label: "Martell", href: "/danh-muc/ruou-manh?q=Martell" },
              ],
            },
          ],
        },
        {
          label: t.accessories,
          href: "/danh-muc/phu-kien",
          children: [
            { label: "Decanter", href: "/danh-muc/phu-kien?q=Decanter" },
            { label: "Ly rượu vang", href: "/danh-muc/phu-kien?q=Ly" },
            { label: "Tủ Rượu Vang", href: "/danh-muc/phu-kien?q=T%E1%BB%A7" },
            { label: "Phụ Kiện Khác", href: "/danh-muc/phu-kien" },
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
                className={`px-2 py-0.5 transition ${lang === "vi"
                    ? "bg-[#b30000] text-white"
                    : "text-gray-300 hover:text-white"
                  }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => switchLang("en")}
                className={`px-2 py-0.5 transition ${lang === "en"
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
      <nav className="relative hidden bg-[#b30000] text-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-1 px-4 xl:gap-2">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <div
                key={item.label}
                className={`group ${item.megaColumns ? "static" : "relative"}`}
              >
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-1 whitespace-nowrap px-3.5 py-3 text-[12.5px] font-semibold uppercase tracking-wide transition hover:bg-[#880000]/70 xl:px-4 after:absolute after:bottom-0 after:left-2.5 after:right-2.5 after:h-[2.5px] after:bg-amber-400 after:transition-transform after:duration-200 group-hover:after:scale-x-100 ${
                    isActive
                      ? "text-amber-200 after:scale-x-100"
                      : "after:scale-x-0"
                  }`}
                >
                  <span>{item.label}</span>
                  {(item.megaColumns || item.children) && (
                    <ChevronDown className="h-3.5 w-3.5 opacity-85" />
                  )}
                </Link>

              {/* 3-Column Full-Width Mega Menu (matching screenshot 1) */}
              {item.megaColumns && (
                <div className="invisible absolute left-0 right-0 top-full z-50 border-t-2 border-amber-400 bg-[#f4f4f4] text-gray-800 opacity-0 shadow-2xl transition-all duration-150 group-hover:visible group-hover:opacity-100">
                  <div className="mx-auto grid max-w-7xl grid-cols-3 gap-10 px-6 py-6">
                    {item.megaColumns.map((col) => (
                      <div key={col.heading}>
                        <div className="mb-3 border-b border-gray-300 pb-1.5 text-xs font-extrabold uppercase tracking-wider text-gray-800">
                          {col.heading}
                        </div>
                        <ul className="space-y-1.5">
                          {col.items.map((sub) => (
                            <li key={sub.label}>
                              <Link
                                href={sub.href}
                                className="block py-0.5 text-[13px] font-medium text-gray-700 transition hover:text-[#b30000]"
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Compact Vertical Dropdown (matching screenshot 2 for Accessories) */}
              {item.children && (
                <div className="invisible absolute left-0 top-full z-50 min-w-[210px] border-t-2 border-amber-400 bg-[#f4f4f4] py-2 text-gray-800 opacity-0 shadow-xl transition-all duration-150 group-hover:visible group-hover:opacity-100">
                  {item.children.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      className="block px-4 py-2 text-[13px] font-semibold text-gray-800 transition hover:bg-white hover:text-[#b30000]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            );
          })}
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-gray-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const hasSubs = Boolean(item.megaColumns || item.children);
              const isOpen = mobileExpanded === item.label;
              return (
                <div key={item.label} className="border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex-1 rounded-md px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-[#fff0f0] hover:text-[#b30000]"
                    >
                      {item.label}
                    </Link>
                    {hasSubs && (
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded(isOpen ? null : item.label)
                        }
                        className="p-2 text-gray-500"
                        aria-label="Toggle submenu"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180 text-[#b30000]" : ""
                            }`}
                        />
                      </button>
                    )}
                  </div>

                  {isOpen && item.megaColumns && (
                    <div className="mb-2 space-y-3 rounded-lg bg-gray-50 px-4 py-3">
                      {item.megaColumns.map((col) => (
                        <div key={col.heading}>
                          <div className="mb-1 text-[11px] font-bold uppercase text-gray-500">
                            {col.heading}
                          </div>
                          <div className="grid grid-cols-2 gap-1">
                            {col.items.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="py-1 text-xs text-gray-700 hover:text-[#b30000]"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {isOpen && item.children && (
                    <div className="mb-2 space-y-1 rounded-lg bg-gray-50 px-4 py-2">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1 text-xs font-medium text-gray-700 hover:text-[#b30000]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
