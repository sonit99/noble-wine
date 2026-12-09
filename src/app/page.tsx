import Link from "next/link";
import {
  Truck,
  ShieldCheck,
  RefreshCw,
  Headphones,
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  BookOpen,
} from "lucide-react";
import { getNews, getProducts, getSiteConfig } from "@/lib/data";
import { getServerLang } from "@/lib/lang-server";
import { DICT, translateNewsArticle, translateShowroom } from "@/lib/i18n";
import ProductCard from "@/components/ProductCard";
import HeroBannerSlider from "@/components/HeroBannerSlider";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const config = getSiteConfig();
  const products = getProducts();
  const news = getNews();
  const lang = await getServerLang();
  const t = DICT[lang];

  const vangY = products.filter((p) => p.category === "vang-y").slice(0, 8);
  const vangPhap = products.filter((p) => p.category === "vang-phap").slice(0, 4);
  const vangChile = products.filter((p) => p.category === "vang-chile").slice(0, 4);
  const champagne = products
    .filter((p) => p.category === "champagne-vang-no")
    .slice(0, 4);
  const ruouManh = products.filter((p) => p.category === "ruou-manh").slice(0, 4);

  const quickFilters =
    lang === "en"
      ? [
        { label: "Under 500,000đ", href: "/danh-muc/tat-ca?maxPrice=500000" },
        {
          label: "500,000đ – 1M",
          href: "/danh-muc/tat-ca?minPrice=500000&maxPrice=1000000",
        },
        {
          label: "1M – 2M",
          href: "/danh-muc/tat-ca?minPrice=1000000&maxPrice=2000000",
        },
        { label: "Luxury Over 2M", href: "/danh-muc/tat-ca?minPrice=2000000" },
        { label: "High ABV ≥ 15%", href: "/danh-muc/tat-ca?minAbv=15" },
        { label: "White & Sweet Wines", href: "/danh-muc/tat-ca?type=vang-trang" },
        { label: "Magnum 1.5L – 3L", href: "/danh-muc/tat-ca?minVol=1500" },
      ]
      : [
        { label: "Dưới 500.000đ", href: "/danh-muc/tat-ca?maxPrice=500000" },
        {
          label: "500.000đ – 1 Triệu",
          href: "/danh-muc/tat-ca?minPrice=500000&maxPrice=1000000",
        },
        {
          label: "1 – 2 Triệu",
          href: "/danh-muc/tat-ca?minPrice=1000000&maxPrice=2000000",
        },
        { label: "Cao cấp trên 2 Triệu", href: "/danh-muc/tat-ca?minPrice=2000000" },
        { label: "Vang Nồng Độ ≥ 15%", href: "/danh-muc/tat-ca?minAbv=15" },
        { label: "Vang Trắng & Ngọt", href: "/danh-muc/tat-ca?type=vang-trang" },
        { label: "Chai Lớn 1.5L – 3L", href: "/danh-muc/tat-ca?minVol=1500" },
      ];

  const sections =
    lang === "en"
      ? [
        {
          title: "Italian Wines",
          subtitle: "Primitivo di Manduria, Negroamaro, Amarone, Moscato D'Asti...",
          href: "/danh-muc/vang-y",
          items: vangY,
        },
        {
          title: "French Wines (Bordeaux & Saint-Émilion)",
          subtitle: "Prestigious Grand Cru & Grand Cru Classé estates",
          href: "/danh-muc/vang-phap",
          items: vangPhap,
        },
        {
          title: "Chilean Wines",
          subtitle: "Esfuerzo Del Campo Cabernet Sauvignon Collection",
          href: "/danh-muc/vang-chile",
          items: vangChile,
        },
        {
          title: "Champagne & Sparkling Wines",
          subtitle: "Victoire Champagne (France) & Collalto Prosecco (Italy)",
          href: "/danh-muc/champagne-vang-no",
          items: champagne,
        },
        {
          title: "Spirits & Fine Whisky",
          subtitle: "Matsui / Kurayoshi Japanese Whisky & Scottish Single Malt",
          href: "/danh-muc/ruou-manh",
          items: ruouManh,
        },
      ]
      : [
        {
          title: "Rượu Vang Ý Nhập Khẩu",
          subtitle: "Primitivo di Manduria, Negroamaro, Amarone, Moscato D'Asti...",
          href: "/danh-muc/vang-y",
          items: vangY,
        },
        {
          title: "Rượu Vang Pháp (Bordeaux & Saint-Émilion)",
          subtitle: "Phân hạng Grand Cru & Grand Cru Classé trứ danh",
          href: "/danh-muc/vang-phap",
          items: vangPhap,
        },
        {
          title: "Rượu Vang Chile",
          subtitle: "Bộ sưu tập Esfuerzo Del Campo Cabernet Sauvignon",
          href: "/danh-muc/vang-chile",
          items: vangChile,
        },
        {
          title: "Champagne & Rượu Vang Nổ",
          subtitle: "Victoire Champagne Pháp & Collalto Prosecco Ý",
          href: "/danh-muc/champagne-vang-no",
          items: champagne,
        },
        {
          title: "Rượu Mạnh & Whisky Tuyển Chọn",
          subtitle: "Whisky Nhật Bản Matsui / Kurayoshi & Single Malt Scotland",
          href: "/danh-muc/ruou-manh",
          items: ruouManh,
        },
      ];

  return (
    <div>
      <HeroBannerSlider
        banners={config.heroBanners}
        brandName={config.brandName}
        lang={lang}
      />

      {/* 4 Trust Badges */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 lg:grid-cols-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff0f0] text-[#b30000]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-900">{t.trust1Title}</div>
              <div className="text-[11px] text-gray-500">{t.trust1Sub}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff0f0] text-[#b30000]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-900">{t.trust2Title}</div>
              <div className="text-[11px] text-gray-500">{t.trust2Sub}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff0f0] text-[#b30000]">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-900">{t.trust3Title}</div>
              <div className="text-[11px] text-gray-500">{t.trust3Sub}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff0f0] text-[#b30000]">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-900">{t.trust4Title}</div>
              <div className="text-[11px] text-gray-500">{t.trust4Sub}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Filter Chips */}
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-900">
              {t.quickFilterTitle}
            </h2>
            <Link
              href="/danh-muc/tat-ca"
              className="text-xs font-semibold text-[#b30000] hover:underline"
            >
              {t.viewAllProducts} {products.length} {t.productsUnit} →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {quickFilters.map((f) => (
              <Link
                key={f.label}
                href={f.href}
                className="rounded-full border border-gray-200 bg-gray-50 px-3.5 py-1.5 text-xs font-medium text-gray-700 transition hover:border-[#b30000] hover:bg-[#fff0f0] hover:text-[#b30000]"
              >
                {f.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Category Product Shelves */}
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-8">
        {sections.map((sec) => (
          <section key={sec.title}>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b-2 border-[#b30000] pb-2">
              <div>
                <h2 className="text-lg font-extrabold uppercase tracking-wide text-[#b30000] md:text-xl">
                  {sec.title}
                </h2>
                <p className="text-xs text-gray-500">{sec.subtitle}</p>
              </div>
              <Link
                href={sec.href}
                className="flex items-center gap-1 text-xs font-bold text-[#b30000] hover:underline"
              >
                <span>{t.viewAll}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
              {sec.items.map((product) => (
                <ProductCard key={product.id} product={product} lang={lang} />
              ))}
            </div>
          </section>
        ))}

        {/* News & Wine Knowledge */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#b30000]" />
              <h2 className="text-lg font-extrabold uppercase text-gray-900">
                {t.newsSectionTitle}
              </h2>
            </div>
            <Link
              href="/tin-tuc"
              className="text-xs font-bold text-[#b30000] hover:underline"
            >
              {t.viewAll} →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {news.map((raw) => {
              const article = translateNewsArticle(raw, lang);
              return (
                <Link
                  key={article.id}
                  href={`/tin-tuc/${article.slug}`}
                  className="group flex flex-col rounded-lg border border-gray-100 bg-gray-50 p-4 transition hover:border-[#b30000]/40 hover:bg-white hover:shadow-sm"
                >
                  <span className="text-[11px] font-semibold uppercase text-[#b30000]">
                    {article.category}
                  </span>
                  <h3 className="mt-1.5 line-clamp-2 text-sm font-bold text-gray-900 group-hover:text-[#b30000]">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-gray-600">
                    {article.excerpt}
                  </p>
                  <span className="mt-auto pt-3 text-xs font-semibold text-[#b30000]">
                    {t.readMore}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Showrooms Section */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 md:p-6">
          <div className="mb-5 border-b border-gray-200 pb-3">
            <h2 className="text-lg font-extrabold uppercase text-gray-900">
              {t.showroomSectionTitle} {config.brandName}
            </h2>
            <p className="text-xs text-gray-500">{t.showroomSectionSub}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {config.showrooms.map((raw) => {
              const s = translateShowroom(raw, lang);
              return (
                <div
                  key={s.id}
                  className="rounded-lg border border-gray-200 bg-[#fafafa] p-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#b30000]">{s.name}</h3>
                    <span className="rounded bg-[#fff0f0] px-2 py-0.5 text-xs font-semibold text-[#b30000]">
                      {s.city}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2 text-sm text-gray-700">
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b30000]" />
                      <span>{s.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0 text-[#b30000]" />
                      <a
                        href={`tel:${s.phone.replace(/\s+/g, "")}`}
                        className="font-semibold text-gray-900 hover:text-[#b30000]"
                      >
                        {s.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="h-4 w-4 shrink-0 text-gray-400" />
                      <span>{s.hours}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
