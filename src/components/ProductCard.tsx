import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { DICT, translateCountry, translateWineType, type Lang } from "@/lib/i18n";
import ProductBottlePlaceholder from "./ProductBottlePlaceholder";

interface Props {
  product: Product;
  lang?: Lang;
}

function CountryFlag({ country }: { country: string }) {
  if (country === "Ý") {
    return (
      <svg viewBox="0 0 18 12" className="h-2.5 w-3.5 shrink-0 rounded-[2px] shadow-xs">
        <rect width="6" height="12" x="0" fill="#009246" />
        <rect width="6" height="12" x="6" fill="#ffffff" />
        <rect width="6" height="12" x="12" fill="#ce2b37" />
      </svg>
    );
  }
  if (country === "Pháp") {
    return (
      <svg viewBox="0 0 18 12" className="h-2.5 w-3.5 shrink-0 rounded-[2px] shadow-xs">
        <rect width="6" height="12" x="0" fill="#0055a4" />
        <rect width="6" height="12" x="6" fill="#ffffff" />
        <rect width="6" height="12" x="12" fill="#ef4135" />
      </svg>
    );
  }
  if (country === "Chile") {
    return (
      <svg viewBox="0 0 18 12" className="h-2.5 w-3.5 shrink-0 rounded-[2px] shadow-xs">
        <rect width="18" height="6" y="0" fill="#ffffff" />
        <rect width="18" height="6" y="6" fill="#d52b1e" />
        <rect width="6" height="6" x="0" y="0" fill="#0039a6" />
      </svg>
    );
  }
  if (country === "Nhật Bản") {
    return (
      <svg viewBox="0 0 18 12" className="h-2.5 w-3.5 shrink-0 rounded-[2px] border border-gray-200 bg-white">
        <circle cx="9" cy="6" r="3.2" fill="#bc002d" />
      </svg>
    );
  }
  if (country === "Scotland") {
    return (
      <svg viewBox="0 0 18 12" className="h-2.5 w-3.5 shrink-0 rounded-[2px] shadow-xs">
        <rect width="18" height="12" fill="#005eb8" />
        <path d="M0 0 L18 12 M18 0 L0 12" stroke="#ffffff" strokeWidth="2.2" />
      </svg>
    );
  }
  return null;
}

export default function ProductCard({ product, lang = "vi" }: Props) {
  const t = DICT[lang];
  const countryLabel = translateCountry(product.country, lang);
  const wineTypeLabel = translateWineType(product.wineType, lang);

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:border-[#b30000]/40 hover:shadow-md">
      <Link
        href={`/san-pham/${product.slug}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#fafafa]"
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
          />
        ) : (
          <ProductBottlePlaceholder
            category={product.category}
            volume={product.volume}
            abv={product.abv}
            country={countryLabel}
          />
        )}

        {/* Top-left badges: compact pills, centered text, never awkwardly stretched */}
        <div className="absolute top-2 left-2 flex flex-col items-start gap-1">
          <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gray-200/90 bg-white/95 px-2.5 py-0.5 text-center text-[10px] font-bold text-gray-800 shadow-sm backdrop-blur-sm">
            <CountryFlag country={product.country} />
            <span>{countryLabel}</span>
          </span>
          {product.volume >= 1500 && (
            <span className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#b8860b] to-[#d4a017] px-2.5 py-0.5 text-center text-[10px] font-bold text-white shadow-sm">
              {t.largeBottle} {product.volume}ml
            </span>
          )}
        </div>

        {product.stockStatus === "low_stock" && (
          <span className="absolute top-2 right-2 rounded-full bg-amber-500 px-2.5 py-0.5 text-center text-[10px] font-bold text-white shadow-sm">
            {t.lowStock}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3">
        <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[11px] text-gray-500">
          <span className="rounded bg-gray-100 px-1.5 py-0.5 font-medium text-gray-700">
            {wineTypeLabel}
          </span>
          <span>• {product.abv}%</span>
          <span>• {product.volume}ml</span>
        </div>

        <Link
          href={`/san-pham/${product.slug}`}
          className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-gray-900 transition group-hover:text-[#b30000]"
        >
          {product.name}
        </Link>

        <p className="mt-1 truncate text-xs text-gray-500">{product.producer}</p>

        <div className="mt-auto pt-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-base font-bold text-[#b30000]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <Link
            href={`/san-pham/${product.slug}`}
            className="mt-2.5 block w-full rounded border border-[#b30000] bg-white py-1.5 text-center text-xs font-semibold text-[#b30000] transition hover:bg-[#b30000] hover:text-white"
          >
            {t.viewDetailBtn}
          </Link>
        </div>
      </div>
    </div>
  );
}
