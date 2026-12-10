import Link from "next/link";
import { Phone, MapPin, Mail, MessageCircle, Wine, Facebook } from "lucide-react";
import type { SiteConfig } from "@/types";
import { CATEGORY_LABELS_I18N, DICT, getCompanyName, translateShowroom, type Lang } from "@/lib/i18n";

export default function Footer({
  config,
  lang = "vi",
}: {
  config: SiteConfig;
  lang?: Lang;
}) {
  const t = DICT[lang];
  const catLabels = CATEGORY_LABELS_I18N[lang];

  return (
    <>
      <footer className="mt-12 border-t-4 border-[#b30000] bg-[#1a1a1a] text-gray-300 pb-20 lg:pb-0">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            {config.logoUrl ? (
              <div className="mb-4 flex items-center gap-3">
                <img
                  src={config.logoUrl}
                  alt={config.brandName}
                  className="h-12 w-12 rounded-full bg-white object-contain p-0.5"
                />
                <span className="text-lg font-extrabold tracking-wider text-white">
                  {config.brandName}
                </span>
              </div>
            ) : (
              <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-dashed border-gray-600 px-3 py-2">
                <Wine className="h-5 w-5 text-[#e53935]" />
                <span className="text-base font-bold tracking-wider text-white">
                  {config.brandName}
                </span>
              </div>
            )}
            <p className="text-sm font-semibold text-white">{getCompanyName(config, lang)}</p>
            <p className="mt-1 text-xs text-amber-300">{t.taxNote}</p>
            <div className="mt-4 space-y-2.5 text-xs">
              {config.showrooms.map((raw) => {
                const s = translateShowroom(raw, lang);
                return (
                  <div key={s.id} className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e53935]" />
                    <div>
                      <span className="font-semibold text-white">{s.city}: </span>
                      <span>{s.address}</span>
                    </div>
                  </div>
                );
              })}
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#e53935]" />
                <span>
                  {config.hotline1} / {config.hotline2}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#e53935]" />
                <span>{config.email}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              {t.footerCatHeading}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/danh-muc/vang-y" className="hover:text-white">
                  {catLabels["vang-y"]}
                </Link>
              </li>
              <li>
                <Link href="/danh-muc/vang-phap" className="hover:text-white">
                  {catLabels["vang-phap"]}
                </Link>
              </li>
              <li>
                <Link href="/danh-muc/vang-chile" className="hover:text-white">
                  {catLabels["vang-chile"]}
                </Link>
              </li>
              <li>
                <Link href="/danh-muc/champagne-vang-no" className="hover:text-white">
                  {catLabels["champagne-vang-no"]}
                </Link>
              </li>
              <li>
                <Link href="/danh-muc/ruou-manh" className="hover:text-white">
                  {catLabels["ruou-manh"]}
                </Link>
              </li>
              <li>
                <Link href="/danh-muc/phu-kien" className="hover:text-white">
                  {catLabels["phu-kien"]}
                </Link>
              </li>
              <li>
                <Link href="/danh-muc/qua-tang" className="hover:text-white">
                  {catLabels["qua-tang"]}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              {t.footerPolicyHeading}
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/chinh-sach/gioi-thieu" className="hover:text-white">
                  {lang === "en" ? "About Noble Wine" : "Giới thiệu Noble Wine"}
                </Link>
              </li>
              <li>
                <Link href="/chinh-sach/huong-dan-dat-hang" className="hover:text-white">
                  {lang === "en"
                    ? "Ordering & Payment Guide"
                    : "Hướng dẫn đặt hàng & thanh toán"}
                </Link>
              </li>
              <li>
                <Link href="/chinh-sach/van-chuyen" className="hover:text-white">
                  {lang === "en"
                    ? "Shipping & Delivery Policy"
                    : "Chính sách vận chuyển & giao nhận"}
                </Link>
              </li>
              <li>
                <Link href="/chinh-sach/doi-tra" className="hover:text-white">
                  {lang === "en"
                    ? "Return & Warranty Policy"
                    : "Chính sách đổi trả & bảo hành"}
                </Link>
              </li>
              <li>
                <Link href="/chinh-sach/bao-mat" className="hover:text-white">
                  {lang === "en" ? "Privacy Policy" : "Chính sách bảo mật thông tin"}
                </Link>
              </li>
              <li>
                <Link href="/chinh-sach/dieu-kien-giao-dich" className="hover:text-white">
                  {lang === "en"
                    ? "Terms & Age Policy (18+)"
                    : "Điều kiện giao dịch chung (18+)"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              {t.footerSupportHeading}
            </h3>
            <p className="text-xs leading-relaxed text-gray-400">
              {t.footerSupportDesc}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={config.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded bg-[#0068ff] px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
              >
                Zalo: {config.zaloPhone}
              </a>
              <a
                href={`tel:${config.hotline1.replace(/\s+/g, "")}`}
                className="rounded bg-[#b30000] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#880000]"
              >
                {lang === "en" ? "Call" : "Gọi"}: {config.hotline1}
              </a>
              {config.fanpageUrl && config.fanpageUrl !== "#" && (
                <a
                  href={config.fanpageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded bg-[#1877f2] px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Facebook className="h-3.5 w-3.5" />
                  <span>Facebook</span>
                </a>
              )}
            </div>
            <div className="mt-4 rounded border border-gray-700 bg-black/30 p-3 text-[11px] leading-relaxed text-amber-200/90">
              {t.legalNotice}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 bg-black/40 py-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} {getCompanyName(config, lang)}. Website: {config.domain}
        </div>
      </footer>

      <div className="fixed bottom-6 right-5 z-40 hidden flex-col gap-2.5 lg:flex">
        {config.fanpageUrl && config.fanpageUrl !== "#" && (
          <a
            href={config.fanpageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-[#1877f2] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:scale-105"
          >
            <Facebook className="h-4 w-4" />
            <span>Facebook</span>
          </a>
        )}
        <a
          href={config.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-[#0068ff] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:scale-105"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{t.chatZalo}</span>
        </a>
        <a
          href={`tel:${config.hotline1.replace(/\s+/g, "")}`}
          className="flex items-center gap-2 rounded-full bg-[#b30000] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:scale-105"
        >
          <Phone className="h-4 w-4" />
          <span>{config.hotline1}</span>
        </a>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-4 border-t border-gray-200 bg-white py-2 text-center text-[11px] font-semibold shadow-lg lg:hidden">
        <a
          href={`tel:${config.hotline1.replace(/\s+/g, "")}`}
          className="flex flex-col items-center gap-0.5 text-[#b30000]"
        >
          <Phone className="h-4 w-4" />
          <span>{t.callHotline}</span>
        </a>
        <a
          href={config.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 text-[#0068ff]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{t.chatZalo}</span>
        </a>
        <a
          href={config.fanpageUrl || "https://www.facebook.com/noblewinevn"}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 text-[#1877f2]"
        >
          <Facebook className="h-4 w-4" />
          <span>Facebook</span>
        </a>
        <Link
          href="/lien-he"
          className="flex flex-col items-center gap-0.5 text-gray-700"
        >
          <MapPin className="h-4 w-4" />
          <span>{t.showroom}</span>
        </Link>
      </div>
    </>
  );
}
