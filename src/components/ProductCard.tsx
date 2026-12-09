import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { DICT, translateCountry, translateWineType, type Lang } from "@/lib/i18n";
import ProductBottlePlaceholder from "./ProductBottlePlaceholder";

interface Props {
  product: Product;
  lang?: Lang;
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

        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <span className="rounded bg-gray-900/80 px-2 py-0.5 text-[10px] font-semibold text-white">
            {countryLabel}
          </span>
          {product.volume >= 1500 && (
            <span className="rounded bg-[#c59b27] px-2 py-0.5 text-[10px] font-bold text-white">
              {t.largeBottle} {product.volume}ml
            </span>
          )}
        </div>

        {product.stockStatus === "low_stock" && (
          <span className="absolute top-2 right-2 rounded bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white shadow">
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
