import Link from "next/link";
import { ChevronRight, Gift } from "lucide-react";
import { getProducts, getSiteConfig } from "@/lib/data";
import { getServerLang } from "@/lib/lang-server";
import { CATEGORY_LABELS_I18N, DICT } from "@/lib/i18n";
import CatalogClient from "@/components/CatalogClient";

export const dynamic = "force-dynamic";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const products = getProducts();
  const config = getSiteConfig();
  const lang = await getServerLang();
  const t = DICT[lang];

  const title =
    CATEGORY_LABELS_I18N[lang][slug] ||
    (lang === "en" ? "Product Catalog" : "Danh mục sản phẩm");

  const getStr = (key: string) =>
    typeof sp[key] === "string" ? (sp[key] as string) : undefined;
  const getNum = (key: string) => {
    const v = getStr(key);
    return v && !Number.isNaN(Number(v)) ? Number(v) : undefined;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-4 flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#b30000]">
          {t.home}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-gray-900">{title}</span>
      </nav>

      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h1 className="text-xl font-extrabold uppercase tracking-wide text-[#b30000] md:text-2xl">
          {title}
        </h1>
        {slug === "qua-tang" ? (
          <div className="mt-2 flex items-start gap-3 text-sm text-gray-600">
            <Gift className="mt-0.5 h-5 w-5 shrink-0 text-[#b30000]" />
            <p>
              {lang === "en"
                ? "Noble Wine offers bespoke corporate wine & whisky gift boxes tailored to your budget, with custom greeting cards and full VAT invoicing. Below are our top gifting selections:"
                : "Noble Wine nhận thiết kế Hộp quà rượu vang & Whisky doanh nghiệp theo ngân sách, hỗ trợ in thiệp, khắc tên và xuất hóa đơn VAT đầy đủ. Dưới đây là các dòng rượu biếu tặng được ưa chuộng nhất:"}
            </p>
          </div>
        ) : (
          <p className="mt-1 text-xs text-gray-600 md:text-sm">
            {lang === "en"
              ? "Authentic imported wines, spirits & accessories from Noble Wine. Use the filters below or contact our Hotline for best retail and wholesale pricing."
              : "Sản phẩm nhập khẩu chính hãng từ bảng báo giá Noble Wine. Quý khách vui lòng sử dụng bộ lọc bên dưới hoặc liên hệ Hotline để được tư vấn giá sỉ/lẻ tốt nhất."}
          </p>
        )}
      </div>

      <CatalogClient
        products={products}
        categorySlug={slug}
        lang={lang}
        zaloUrl={config.zaloUrl}
        hotline={config.hotline1}
        initialQuery={getStr("q")}
        initialCountry={getStr("country")}
        initialType={getStr("type")}
        initialGrape={getStr("grape")}
        initialMinPrice={getNum("minPrice")}
        initialMaxPrice={getNum("maxPrice")}
        initialMinVol={getNum("minVol")}
        initialMinAbv={getNum("minAbv")}
      />
    </div>
  );
}
