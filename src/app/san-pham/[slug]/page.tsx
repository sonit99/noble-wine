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
  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const specs = [
    { label: "Xuất xứ", value: product.country },
    { label: "Hãng sản xuất", value: product.producer },
    { label: "Loại rượu", value: product.wineType },
    ...(product.grape ? [{ label: "Giống nho", value: product.grape }] : []),
    { label: "Nồng độ cồn", value: `${product.abv}%` },
    { label: "Dung tích", value: `${product.volume} ml` },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {/* Breadcrumbs */}
      <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#b30000]">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/danh-muc/${product.category}`}
          className="hover:text-[#b30000]"
        >
          {product.categoryLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-gray-900">{product.name}</span>
      </nav>

      {/* Main Product Box */}
      <div className="grid grid-cols-1 gap-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:grid-cols-12 lg:p-8">
        {/* Left: Image / Bottle Placeholder */}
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
                country={product.country}
              />
            )}

            {product.stockStatus === "low_stock" && (
              <span className="absolute right-3 top-3 rounded bg-amber-500 px-3 py-1 text-xs font-bold text-white shadow">
                Tình trạng: Còn ít
              </span>
            )}
          </div>
        </div>

        {/* Right: Info & CTA */}
        <div className="flex flex-col lg:col-span-7">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#fff0f0] px-2.5 py-0.5 text-xs font-bold text-[#b30000]">
              {product.categoryLabel}
            </span>
            <span className="rounded bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
              {product.stockStatus === "low_stock" ? "Còn ít hàng" : "Sẵn hàng"}
            </span>
          </div>

          <h1 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
            {product.name}
          </h1>

          {/* Specs Grid (like ruoutot.net) */}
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

          {/* Legal Warning (like ruoutot.net) */}
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>{config.legalNotice}</span>
          </div>

          {/* Price Box */}
          <div className="mt-5 rounded-xl border border-[#b30000]/20 bg-[#fff0f0]/50 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="text-xs font-semibold uppercase text-gray-600">
                  Giá tham khảo:
                </span>
                <div className="text-3xl font-extrabold text-[#b30000]">
                  {formatPrice(product.price)}
                </div>
              </div>
              <div className="text-right text-xs text-gray-600">
                <div>{config.taxNote}</div>
                <div className="mt-0.5 font-medium text-gray-800">
                  Để kiểm tra tình trạng &amp; giá thùng, vui lòng liên hệ trực tiếp.
                </div>
              </div>
            </div>

            {/* Primary CTAs matching ruoutot.net (Zalo + Hotline, no cart) */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={config.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg bg-[#0068ff] px-5 py-3 text-sm font-bold text-white shadow transition hover:bg-blue-700"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Liên hệ Zalo ({config.zaloPhone})</span>
              </a>
              <a
                href={`tel:${config.hotline1.replace(/\s+/g, "")}`}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#b30000] px-5 py-3 text-sm font-bold text-white shadow transition hover:bg-[#880000]"
              >
                <Phone className="h-5 w-5" />
                <span>Liên hệ Hotline ({config.hotline1})</span>
              </a>
            </div>
          </div>

          {/* Quick Consultation Form */}
          <div className="mt-4">
            <ConsultationForm productName={product.name} productSlug={product.slug} />
          </div>

          {/* 4 Commitment Badges */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 text-xs sm:grid-cols-4">
            <div className="flex items-center gap-2 text-gray-700">
              <Truck className="h-4 w-4 shrink-0 text-[#b30000]" />
              <span>Giao hàng toàn quốc</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#b30000]" />
              <span>Chính hãng 100%</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <RefreshCw className="h-4 w-4 shrink-0 text-[#b30000]" />
              <span>Đổi trả linh hoạt</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Headphones className="h-4 w-4 shrink-0 text-[#b30000]" />
              <span>Hỗ trợ 24/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description, Price Table & Tasting Notes */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 lg:col-span-8">
          <div>
            <h2 className="border-b-2 border-[#b30000] pb-2 text-lg font-bold uppercase text-gray-900">
              Thông tin sản phẩm
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4">
              <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-[#b30000]">
                <Wine className="h-4 w-4" />
                <span>Ghi chú hương vị (Tasting Notes)</span>
              </div>
              <p className="text-xs leading-relaxed text-gray-700">
                {product.tastingNotes}
              </p>
            </div>

            <div className="rounded-lg border border-gray-100 bg-gray-50 p-4">
              <div className="mb-1.5 flex items-center gap-2 text-sm font-bold text-[#b30000]">
                <Utensils className="h-4 w-4" />
                <span>Kết hợp món ăn (Food Pairing)</span>
              </div>
              <p className="text-xs leading-relaxed text-gray-700">
                {product.foodPairing}
              </p>
            </div>
          </div>

          {/* Pricing Table like ruoutot.net */}
          <div>
            <h3 className="mb-3 text-base font-bold text-gray-900">
              Bảng giá bán {product.name} tại Noble Wine
            </h3>
            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-100 text-xs uppercase text-gray-700">
                  <tr>
                    <th className="px-4 py-2.5">Phân loại</th>
                    <th className="px-4 py-2.5">Đơn giá</th>
                    <th className="px-4 py-2.5">Ghi chú</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-2.5 font-medium">Giá bán lẻ (1 chai)</td>
                    <td className="px-4 py-2.5 font-bold text-[#b30000]">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-gray-500">
                      {config.taxNote}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-medium">
                      Giá bán theo thùng (6 chai) / Giá sỉ
                    </td>
                    <td className="px-4 py-2.5 font-bold text-[#0068ff]">
                      Liên hệ ({config.hotline1})
                    </td>
                    <td className="px-4 py-2.5 text-xs text-gray-500">
                      Chiết khấu tốt cho nhà hàng, tiệc, doanh nghiệp
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Showroom Sidebar */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h3 className="mb-3 border-b border-gray-100 pb-2 text-sm font-bold uppercase text-gray-900">
              Hệ thống Showroom Noble Wine
            </h3>
            <div className="space-y-4 text-xs">
              {config.showrooms.map((s) => (
                <div key={s.id} className="rounded-lg bg-gray-50 p-3">
                  <div className="font-bold text-[#b30000]">{s.name}</div>
                  <div className="mt-1 text-gray-700">{s.address}</div>
                  <div className="mt-1 font-semibold text-gray-900">
                    Hotline: {s.phone}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 border-b-2 border-[#b30000] pb-2 text-lg font-extrabold uppercase text-[#b30000]">
            Sản phẩm cùng danh mục
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
