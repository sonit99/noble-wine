"use client";

import { useEffect, useState } from "react";
import { Wine, ShieldAlert } from "lucide-react";

export default function AgeGateModal({ brandName }: { brandName: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const verified = localStorage.getItem("noble_wine_age_verified");
      if (!verified) {
        setOpen(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleConfirm = () => {
    try {
      localStorage.setItem("noble_wine_age_verified", "true");
    } catch {
      // Ignore
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-2xl border border-gray-200">
        <div className="bg-gradient-to-r from-[#880000] to-[#b30000] px-6 py-5 text-center text-white">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
            <Wine className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-bold tracking-wide uppercase">
            {brandName} — Xác nhận độ tuổi
          </h2>
        </div>

        <div className="p-6 text-center">
          <p className="text-sm leading-relaxed text-gray-700">
            Theo quy định pháp luật Việt Nam về kinh doanh đồ uống có cồn, các sản phẩm tại website này{" "}
            <strong className="text-[#b30000]">không dành cho người dưới 18 tuổi</strong> và phụ nữ đang mang thai.
          </p>
          <p className="mt-3 text-base font-semibold text-gray-900">
            Quý khách vui lòng xác nhận đã đủ 18 tuổi trở lên để tiếp tục truy cập?
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              onClick={handleConfirm}
              className="flex-1 rounded-lg bg-[#b30000] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#880000]"
            >
              Tôi đã đủ 18 tuổi
            </button>
            <a
              href="https://www.google.com"
              className="flex-1 rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              Chưa đủ 18 tuổi
            </a>
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-500">
            <ShieldAlert className="h-3.5 w-3.5 text-[#b30000]" />
            <span>Đã uống rượu bia — Không lái xe</span>
          </div>
        </div>
      </div>
    </div>
  );
}
