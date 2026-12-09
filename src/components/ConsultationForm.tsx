"use client";

import { useState } from "react";
import { PhoneCall, CheckCircle2 } from "lucide-react";

export default function ConsultationForm({
  productName,
  productSlug,
}: {
  productName: string;
  productSlug: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) {
      setError("Vui lòng nhập số điện thoại để nhân viên liên hệ.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || "Khách hàng",
          phone: phone.trim(),
          productName,
          productSlug,
          note: note.trim() || `Quan tâm sản phẩm: ${productName}`,
        }),
      });
      if (!res.ok) throw new Error("Gửi thất bại");
      setDone(true);
      setName("");
      setPhone("");
      setNote("");
    } catch {
      setError("Có lỗi xảy ra, vui lòng gọi trực tiếp Hotline.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
        <div className="flex items-center gap-2 font-bold">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          <span>Đã nhận yêu cầu tư vấn!</span>
        </div>
        <p className="mt-1 text-xs">
          Chuyên viên Noble Wine sẽ liên hệ lại với bạn trong ít phút (giờ làm việc).
        </p>
        <button
          onClick={() => setDone(false)}
          className="mt-2 text-xs font-semibold text-emerald-700 underline"
        >
          Gửi yêu cầu khác
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-gray-200 bg-gray-50 p-3.5"
    >
      <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase text-gray-800">
        <PhoneCall className="h-3.5 w-3.5 text-[#b30000]" />
        <span>Để lại SĐT nhận báo giá &amp; tư vấn nhanh</span>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Họ và tên (không bắt buộc)"
          className="rounded border border-gray-300 bg-white px-3 py-1.5 text-xs focus:border-[#b30000] focus:outline-none"
        />
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Số điện thoại *"
          className="rounded border border-gray-300 bg-white px-3 py-1.5 text-xs focus:border-[#b30000] focus:outline-none"
        />
      </div>
      <div className="mt-2 flex gap-2">
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Ghi chú (VD: Lấy 1 thùng, giao Hà Nội/HCM...)"
          className="flex-1 rounded border border-gray-300 bg-white px-3 py-1.5 text-xs focus:border-[#b30000] focus:outline-none"
        />
        <button
          type="submit"
          disabled={submitting}
          className="shrink-0 rounded bg-gray-900 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#b30000] disabled:opacity-60"
        >
          {submitting ? "Đang gửi..." : "Gửi SĐT"}
        </button>
      </div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </form>
  );
}
