import Link from "next/link";
import { ChevronRight, Calendar } from "lucide-react";
import { getNews } from "@/lib/data";

export const dynamic = "force-dynamic";

export default function NewsListPage() {
  const articles = getNews();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-4 flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#b30000]">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-gray-900">Tin tức &amp; Kiến thức</span>
      </nav>

      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5">
        <h1 className="text-xl font-extrabold uppercase text-[#b30000] md:text-2xl">
          Kiến Thức Rượu Vang &amp; Tin Tức Noble Wine
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Chia sẻ kinh nghiệm chọn vang, bảo quản, kết hợp món ăn và khám phá các dòng Whisky danh tiếng.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {articles.map((a) => (
          <Link
            key={a.id}
            href={`/tin-tuc/${a.slug}`}
            className="group flex flex-col rounded-xl border border-gray-200 bg-white p-5 transition hover:border-[#b30000]/40 hover:shadow-md"
          >
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="rounded bg-[#fff0f0] px-2.5 py-0.5 font-semibold text-[#b30000]">
                {a.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {a.publishedAt}
              </span>
            </div>
            <h2 className="mt-3 text-lg font-bold text-gray-900 group-hover:text-[#b30000]">
              {a.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{a.excerpt}</p>
            <span className="mt-4 text-xs font-bold text-[#b30000]">
              Đọc chi tiết →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
