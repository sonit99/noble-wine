import Link from "next/link";
import { ChevronRight, MapPin, Phone, Clock, MessageCircle, Facebook } from "lucide-react";
import { getSiteConfig } from "@/lib/data";
import { getServerLang } from "@/lib/lang-server";
import { DICT, getCompanyName, translateShowroom } from "@/lib/i18n";
import ConsultationForm from "@/components/ConsultationForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const config = getSiteConfig();
  const lang = await getServerLang();
  const t = DICT[lang];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-4 flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#b30000]">
          {t.home}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-gray-900">{t.stores}</span>
      </nav>

      <div className="rounded-xl border border-gray-200 bg-white p-6 md:p-8">
        <h1 className="text-2xl font-extrabold uppercase text-[#b30000]">
          {t.showroomSectionTitle} &amp; {lang === "en" ? "Contact" : "Liên Hệ"}{" "}
          {config.brandName}
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          {getCompanyName(config, lang)} — {t.taglineShort}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {config.showrooms.map((raw) => {
            const s = translateShowroom(raw, lang);
            return (
              <div
                key={s.id}
                className="rounded-xl border border-gray-200 bg-gray-50 p-5"
              >
                <span className="rounded bg-[#b30000] px-2.5 py-0.5 text-xs font-bold text-white">
                  {s.city}
                </span>
                <h2 className="mt-2 text-lg font-bold text-gray-900">{s.name}</h2>
                <div className="mt-3 space-y-2.5 text-sm text-gray-700">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b30000]" />
                    <span>{s.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0 text-[#b30000]" />
                    <a
                      href={`tel:${s.phone.replace(/\s+/g, "")}`}
                      className="font-bold text-[#b30000] hover:underline"
                    >
                      {s.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-gray-500" />
                    <span>{s.hours}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-base font-bold uppercase text-gray-900">
              {t.footerSupportHeading}
            </h3>
            <p className="text-sm text-gray-600">{t.footerSupportDesc}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={config.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-[#0068ff] px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {t.chatZalo}: {config.zaloPhone}
                </span>
              </a>
              <a
                href={`tel:${config.hotline1.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 rounded-lg bg-[#b30000] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#880000]"
              >
                <Phone className="h-4 w-4" />
                <span>Hotline: {config.hotline1}</span>
              </a>
              {config.fanpageUrl && config.fanpageUrl !== "#" && (
                <a
                  href={config.fanpageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-[#1877f2] px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
                >
                  <Facebook className="h-4 w-4" />
                  <span>Facebook Fanpage</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConsultationForm
              productName="Tư vấn chung / Đặt hàng tại Showroom"
              productSlug="lien-he"
              lang={lang}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
