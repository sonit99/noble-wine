import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Calendar } from "lucide-react";
import { getNews, getNewsBySlug } from "@/lib/data";
import { getServerLang } from "@/lib/lang-server";
import { DICT, translateNewsArticle } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const raw = getNewsBySlug(slug);
  if (!raw) notFound();

  const lang = await getServerLang();
  const t = DICT[lang];
  const article = translateNewsArticle(raw, lang);
  const others = getNews()
    .filter((n) => n.id !== article.id)
    .map((n) => translateNewsArticle(n, lang));

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <nav className="mb-4 flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#b30000]">
          {t.home}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/tin-tuc" className="hover:text-[#b30000]">
          {t.news}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-gray-900 line-clamp-1">
          {article.title}
        </span>
      </nav>

      <article className="rounded-xl border border-gray-200 bg-white p-6 md:p-8">
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="rounded bg-[#fff0f0] px-2.5 py-0.5 font-semibold text-[#b30000]">
            {article.category}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {article.publishedAt}
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold text-gray-900 md:text-3xl">
          {article.title}
        </h1>
        <p className="mt-3 rounded-lg bg-gray-50 p-4 text-sm font-medium italic text-gray-700">
          {article.excerpt}
        </p>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-gray-800 md:text-base">
          {article.content.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </article>

      {others.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-3 text-base font-bold uppercase text-gray-900">
            {lang === "en" ? "More Articles" : "Bài viết khác"}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.id}
                href={`/tin-tuc/${o.slug}`}
                className="rounded-lg border border-gray-200 bg-white p-4 hover:border-[#b30000]"
              >
                <div className="text-[11px] font-semibold text-[#b30000]">
                  {o.category}
                </div>
                <div className="mt-1 text-sm font-bold text-gray-900 line-clamp-2">
                  {o.title}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
