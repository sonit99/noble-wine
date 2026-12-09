import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Phone,
  MessageCircle,
  ShieldAlert,
  Truck,
  ShieldCheck,
  RefreshCw,
  Headphones,
  Wine,
  Utensils,
} from "lucide-react";
import { getProductBySlug, getProducts, getSiteConfig } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { getServerLang } from "@/lib/lang-server";
import {
  CATEGORY_LABELS_I18N,
  DICT,
  translateCountry,
  translateProducer,
  translateShowroom,
  translateWineType,
} from "@/lib/i18n";
import ProductBottlePlaceholder from "@/components/ProductBottlePlaceholder";
import ProductCard from "@/components/ProductCard";
import ConsultationForm from "@/components/ConsultationForm";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const config = getSiteConfig();
  const allProducts = getProducts();
  const lang = await getServerLang();
  const t = DICT[lang];
  const catLabel =
    CATEGORY_LABELS_I18N[lang][product.category] || product.categoryLabel;

  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const specs = [
    { label: t.originLabel, value: translateCountry(product.country, lang) },
    { label: t.producer, value: translateProducer(product.producer, lang) },
    { label: t.typeLabel, value: translateWineType(product.wineType, lang) },
    ...(product.grape ? [{ label: t.grape, value: product.grape }] : []),
    { label: t.abv, value: `${product.abv}%` },
    { label: t.volume, value: `${product.volume} ml` },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#b30000]">
          {t.home}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/danh-muc/${product.category}`}
          className="hover:text-[#b30000]"
        >
          {catLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-gray-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:grid-cols-12 lg:p-8">
        <div className="lg:col-span-5">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-gray-200 bg-[#fafafa]">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain p-6"
              />
            ) : (
              <ProductBottlePlaceholder
                category={product.category}
                volume={product.volume}
                abv={product.abv}
                country={translateCountry(product.country, lang)}
              />
            )}

            {product.stockStatus === "low_stock" && (
              <span className="absolute right-3 top-3 rounded bg-amber-500 px-3 py-1 text-xs font-bold text-white shadow">
                {t.stockLowLabel}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col lg:col-span-7">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#fff0f0] px-2.5 py-0.5 text-xs font-bold text-[#b30000]">
              {catLabel}
            </span>
            <span className="rounded bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
              {product.stockStatus === "low_stock" ? t.stockLowLabel : t.inStock}
            </span>
          </div>

          <h1 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
            {product.name}
          </h1>

          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 rounded-lg border border-gray-100 bg-gray-50 p-4 text-sm sm:grid-cols-3">
            {specs.map((s) => (
              <div key={s.label}>
                <div className="text-[11px] font-medium uppercase text-gray-500">
                  {s.label}
                </div>
                <div className="font-semibold text-gray-900">{s.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>{t.legalNotice}</span>
          </div>

          <div className="mt-5 rounded-xl border border-[#b30000]/20 bg-[#fff0f0]/50 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="text-xs font-semibold uppercase text-gray-600">
                  {t.refPrice}
                </span>
                <div className="text-3xl font-extrabold text-[#b30000]">
                  {formatPrice(product.price)}
                </div>
              </div>
              <div className="text-right text-xs text-gray-600">
                <div>{t.taxNote}</div>
                <div className="mt-0.5 font-medium text-gray-800">
                  {t.checkStockNote}
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={config.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg bg-[#0068ff] px-5 py-3 text-sm font-bold text-white shadow transition hover:bg-blue-700"
              >
                <MessageCircle className="h-5 w-5" />
                <span>
                  {t.zaloContactBtn} ({config.zaloPhone})
                </span>
              </a>
              <a
                href={`tel:${config.hotline1.replace(/\s+/g, "")}`}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#b30000] px-5 py-3 text-sm font-bold text-white shadow transition hover:bg-[#880000]"
              >
                <Phone className="h-5 w-5" />
                <span>
                  {t.hotlineContactBtn} ({config.hotline1})
                </span>
              </a>
            </div>
          </div>

          <div className="mt-4">
            <ConsultationForm
              productName={product.name}
              productSlug={product.slug}
              lang={lang}
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 text-xs sm:grid-cols-4">
            <div className="flex items-center gap-2 text-gray-700">
              <Truck className="h-4 w-4 shrink-0 text-[#b30000]" />
              <span>{t.trust1Title}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#b30000]" />
              <span>{t.trust2Title}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <RefreshCw className="h-4 w-4 shrink-0 text-[#b30000]" />
              <span>{t.trust3Title}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Headphones className="h-4 w-4 shrink-0 text-[#b30000]" />
              <span>{t.trust4Title}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 lg:col-span-8">
          <div>
            <h2 className="border-b-2 border-[#b30000] pb-2 text-lg font-bold uppercase text-gray-900">
              {t.productInfoHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4">
              <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-[#b30000]">
                <Wine className="h-4 w-4" />
                <span>{t.tastingHeading}</span>
              </div>
              <p className="text-xs leading-relaxed text-gray-700">
                {product.tastingNotes}
              </p>
            </div>

            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4">
              <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-[#b30000]">
                <Utensils className="h-4 w-4" />
                <span>{t.pairingHeading}</span>
              </div>
              <p className="text-xs leading-relaxed text-gray-700">
                {product.foodPairing}
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-base font-bold text-gray-900">
              {t.priceTableHeading}
            </h3>
            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-100 text-xs uppercase text-gray-700">
                  <tr>
                    <th className="px-4 py-2.5">{t.priceColType}</th>
                    <th className="px-4 py-2.5">{t.priceColValue}</th>
                    <th className="px-4 py-2.5">{t.priceColNote}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-2.5 font-medium">{t.retailRow}</td>
                    <td className="px-4 py-2.5 font-bold text-[#b30000]">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-gray-500">
                      {t.taxNote}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-medium">{t.caseRow}</td>
                    <td className="px-4 py-2.5 font-bold text-[#0068ff]">
                      {t.contactBtnText} ({config.hotline1})
                    </td>
                    <td className="px-4 py-2.5 text-xs text-gray-500">
                      {t.caseNote}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h3 className="mb-3 border-b border-gray-100 pb-2 text-sm font-bold uppercase text-gray-900">
              {t.showroomSectionTitle} {config.brandName}
            </h3>
            <div className="space-y-4 text-xs">
              {config.showrooms.map((raw) => {
                const s = translateShowroom(raw, lang);
                return (
                  <div key={s.id} className="rounded-lg bg-gray-50 p-3">
                    <div className="font-bold text-[#b30000]">{s.name}</div>
                    <div className="mt-1 text-gray-700">{s.address}</div>
                    <div className="mt-1 font-semibold text-gray-900">
                      Hotline: {s.phone}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 border-b-2 border-[#b30000] pb-2 text-lg font-extrabold uppercase text-[#b30000]">
            {t.relatedHeading}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} lang={lang} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
