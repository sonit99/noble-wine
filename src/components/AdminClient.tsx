"use client";

import { useState } from "react";
import {
  Package,
  Settings,
  PhoneIncoming,
  Plus,
  Trash2,
  Edit3,
  Upload,
  Check,
  X,
} from "lucide-react";
import type { Product, SiteConfig, CustomerInquiry } from "@/types";
import { formatPrice, CATEGORY_LABELS } from "@/lib/format";

interface Props {
  initialProducts: Product[];
  initialConfig: SiteConfig;
  initialInquiries: CustomerInquiry[];
}

export default function AdminClient({
  initialProducts,
  initialConfig,
  initialInquiries,
}: Props) {
  const [tab, setTab] = useState<"products" | "config" | "inquiries">("products");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [config, setConfig] = useState<SiteConfig>(initialConfig);
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>(initialInquiries);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Partial<Product> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const uploadImage = async (file: File, folder: "products" | "banners" | "brand") => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (!res.ok) throw new Error("Upload failed");
    const data = (await res.json()) as { url: string };
    return data.url;
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const method = isNew ? "POST" : "PUT";
    const res = await fetch("/api/products", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    if (res.ok) {
      const saved = (await res.json()) as Product;
      if (isNew) {
        setProducts([saved, ...products]);
        showToast("Đã thêm sản phẩm mới!");
      } else {
        setProducts(products.map((p) => (p.id === saved.id ? saved : p)));
        showToast("Đã cập nhật sản phẩm!");
      }
      setEditing(null);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!confirm(`Xóa sản phẩm "${name}"?`)) return;
    const res = await fetch(`/api/products?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProducts(products.filter((p) => p.id !== id));
      showToast("Đã xóa sản phẩm!");
    }
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/config", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    });
    if (res.ok) {
      showToast("Đã lưu cấu hình website (Logo, Domain, Hotline)!");
    }
  };

  const handleToggleInquiry = async (id: string, current: "new" | "contacted") => {
    const next = current === "new" ? "contacted" : "new";
    const res = await fetch("/api/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: next }),
    });
    if (res.ok) {
      setInquiries(
        inquiries.map((i) => (i.id === id ? { ...i, status: next } : i))
      );
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.categoryLabel.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {toast && (
        <div className="fixed right-5 top-20 z-50 flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg">
          <Check className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5">
        <div>
          <h1 className="text-xl font-extrabold uppercase text-[#b30000]">
            Quản Trị Website Noble Wine (Nội Bộ)
          </h1>
          <p className="mt-1 text-xs text-gray-500">
            Chỉnh sửa sản phẩm, tải ảnh chai rượu, cập nhật Logo/Banner và xem danh sách khách để lại SĐT.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setTab("products")}
            className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold ${
              tab === "products"
                ? "bg-[#b30000] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Package className="h-4 w-4" />
            <span>Sản phẩm ({products.length})</span>
          </button>
          <button
            onClick={() => setTab("config")}
            className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold ${
              tab === "config"
                ? "bg-[#b30000] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Settings className="h-4 w-4" />
            <span>Logo, Banner &amp; Domain</span>
          </button>
          <button
            onClick={() => setTab("inquiries")}
            className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold ${
              tab === "inquiries"
                ? "bg-[#b30000] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <PhoneIncoming className="h-4 w-4" />
            <span>Khách tư vấn ({inquiries.length})</span>
          </button>
        </div>
      </div>

      {/* TAB 1: PRODUCTS */}
      {tab === "products" && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tên sản phẩm hoặc danh mục..."
              className="w-full max-w-sm rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-[#b30000] focus:outline-none"
            />
            <button
              onClick={() => {
                setIsNew(true);
                setEditing({
                  name: "",
                  category: "vang-y",
                  country: "Ý",
                  producer: "",
                  wineType: "Vang đỏ",
                  grape: "",
                  abv: 14,
                  volume: 750,
                  price: 500000,
                  stockStatus: "in_stock",
                  image: "",
                  description: "",
                  tastingNotes: "",
                  foodPairing: "",
                });
              }}
              className="flex items-center gap-1.5 rounded-lg bg-[#b30000] px-4 py-2 text-xs font-bold text-white hover:bg-[#880000]"
            >
              <Plus className="h-4 w-4" />
              <span>Thêm sản phẩm mới</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-100 uppercase text-gray-700">
                <tr>
                  <th className="px-3 py-2.5">Ảnh</th>
                  <th className="px-3 py-2.5">Tên sản phẩm</th>
                  <th className="px-3 py-2.5">Danh mục</th>
                  <th className="px-3 py-2.5">Thông số</th>
                  <th className="px-3 py-2.5">Giá bán</th>
                  <th className="px-3 py-2.5">Trạng thái</th>
                  <th className="px-3 py-2.5 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-3 py-2">
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-12 w-10 rounded border object-contain"
                        />
                      ) : (
                        <span className="inline-block rounded bg-gray-100 px-2 py-1 text-[10px] text-gray-400">
                          Chưa có
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2 font-semibold text-gray-900">
                      {p.name}
                    </td>
                    <td className="px-3 py-2 text-gray-600">{p.categoryLabel}</td>
                    <td className="px-3 py-2 text-gray-600">
                      {p.abv}% • {p.volume}ml
                    </td>
                    <td className="px-3 py-2 font-bold text-[#b30000]">
                      {formatPrice(p.price)}
                    </td>
                    <td className="px-3 py-2">
                      {p.stockStatus === "low_stock" ? (
                        <span className="rounded bg-amber-100 px-2 py-0.5 font-semibold text-amber-800">
                          Còn ít
                        </span>
                      ) : (
                        <span className="rounded bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800">
                          Sẵn hàng
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          onClick={() => {
                            setIsNew(false);
                            setEditing(p);
                          }}
                          className="rounded border border-gray-300 p-1.5 text-gray-700 hover:border-[#b30000] hover:text-[#b30000]"
                          title="Sửa / Tải ảnh"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p.id, p.name)}
                          className="rounded border border-gray-300 p-1.5 text-gray-700 hover:border-red-600 hover:text-red-600"
                          title="Xóa"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: CONFIG (LOGO, BANNER, DOMAIN) */}
      {tab === "config" && (
        <form
          onSubmit={handleSaveConfig}
          className="space-y-6 rounded-xl border border-gray-200 bg-white p-6"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-gray-700">
                Logo Thương Hiệu (tải ảnh PNG/SVG nền trong suốt)
              </label>
              <div className="flex items-center gap-3">
                {config.logoUrl ? (
                  <img
                    src={config.logoUrl}
                    alt="Logo"
                    className="h-14 w-auto rounded border p-1"
                  />
                ) : (
                  <div className="rounded border border-dashed border-gray-300 px-3 py-2 text-xs text-gray-400">
                    Đang để trống Logo
                  </div>
                )}
                <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-xs font-semibold hover:bg-gray-100">
                  <Upload className="h-4 w-4 text-[#b30000]" />
                  <span>Chọn file Logo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadImage(f, "brand");
                      setConfig({ ...config, logoUrl: url });
                      showToast("Đã tải Logo lên! Nhớ bấm Lưu cấu hình.");
                    }}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-gray-700">
                Tên miền (Domain kết nối sau)
              </label>
              <input
                type="text"
                value={config.domain}
                onChange={(e) => setConfig({ ...config, domain: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#b30000] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-gray-700">
                Hotline 1 (Hà Nội)
              </label>
              <input
                type="text"
                value={config.hotline1}
                onChange={(e) =>
                  setConfig({ ...config, hotline1: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-gray-700">
                Hotline 2 (TP.HCM)
              </label>
              <input
                type="text"
                value={config.hotline2}
                onChange={(e) =>
                  setConfig({ ...config, hotline2: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-gray-700">
                Link Chat Zalo
              </label>
              <input
                type="text"
                value={config.zaloUrl}
                onChange={(e) =>
                  setConfig({ ...config, zaloUrl: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-gray-700">
                Email liên hệ
              </label>
              <input
                type="email"
                value={config.email}
                onChange={(e) => setConfig({ ...config, email: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h3 className="mb-3 text-sm font-bold text-gray-900">
              Banner Trang Chủ
            </h3>
            <div className="space-y-4">
              {config.heroBanners.map((b, idx) => (
                <div
                  key={b.id}
                  className="grid grid-cols-1 gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4 md:grid-cols-12"
                >
                  <div className="md:col-span-5">
                    <input
                      type="text"
                      value={b.title}
                      onChange={(e) => {
                        const next = [...config.heroBanners];
                        next[idx] = { ...b, title: e.target.value };
                        setConfig({ ...config, heroBanners: next });
                      }}
                      className="w-full rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <input
                      type="text"
                      value={b.subtitle}
                      onChange={(e) => {
                        const next = [...config.heroBanners];
                        next[idx] = { ...b, subtitle: e.target.value };
                        setConfig({ ...config, heroBanners: next });
                      }}
                      className="w-full rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div className="flex items-center gap-2 md:col-span-3">
                    <label className="flex cursor-pointer items-center gap-1 rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-semibold hover:bg-gray-100">
                      <Upload className="h-3.5 w-3.5 text-[#b30000]" />
                      <span>{b.imageUrl ? "Đổi ảnh" : "Tải ảnh Banner"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const url = await uploadImage(f, "banners");
                          const next = [...config.heroBanners];
                          next[idx] = { ...b, imageUrl: url };
                          setConfig({ ...config, heroBanners: next });
                          showToast("Đã tải ảnh Banner!");
                        }}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="rounded-lg bg-[#b30000] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#880000]"
          >
            Lưu toàn bộ cấu hình
          </button>
        </form>
      )}

      {/* TAB 3: INQUIRIES */}
      {tab === "inquiries" && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          {inquiries.length === 0 ? (
            <p className="py-10 text-center text-sm text-gray-500">
              Chưa có khách hàng nào để lại số điện thoại tư vấn.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-100 uppercase text-gray-700">
                  <tr>
                    <th className="px-3 py-2.5">Thời gian</th>
                    <th className="px-3 py-2.5">Khách hàng</th>
                    <th className="px-3 py-2.5">Số điện thoại</th>
                    <th className="px-3 py-2.5">Sản phẩm quan tâm</th>
                    <th className="px-3 py-2.5">Ghi chú</th>
                    <th className="px-3 py-2.5">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {inquiries.map((inq) => (
                    <tr key={inq.id}>
                      <td className="px-3 py-2.5 text-gray-500">
                        {new Date(inq.createdAt).toLocaleString("vi-VN")}
                      </td>
                      <td className="px-3 py-2.5 font-semibold">{inq.name}</td>
                      <td className="px-3 py-2.5 font-bold text-[#b30000]">
                        {inq.phone}
                      </td>
                      <td className="px-3 py-2.5">{inq.productName}</td>
                      <td className="px-3 py-2.5 text-gray-600">{inq.note}</td>
                      <td className="px-3 py-2.5">
                        <button
                          onClick={() => handleToggleInquiry(inq.id, inq.status)}
                          className={`rounded px-2.5 py-1 font-semibold ${
                            inq.status === "contacted"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {inq.status === "contacted" ? "Đã liên hệ" : "Mới"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* MODAL EDIT / ADD PRODUCT */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleSaveProduct}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between border-b pb-3">
              <h2 className="text-lg font-bold text-gray-900">
                {isNew ? "Thêm sản phẩm mới" : "Chỉnh sửa sản phẩm"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold">Tên sản phẩm *</label>
                <input
                  required
                  type="text"
                  value={editing.name || ""}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">Danh mục</label>
                <select
                  value={editing.category || "vang-y"}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      category: e.target.value as Product["category"],
                    })
                  }
                  className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm"
                >
                  {Object.entries(CATEGORY_LABELS)
                    .filter(([k]) => k !== "tat-ca")
                    .map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">Giá bán (VNĐ) *</label>
                <input
                  required
                  type="number"
                  value={editing.price || 0}
                  onChange={(e) =>
                    setEditing({ ...editing, price: Number(e.target.value) })
                  }
                  className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">Xuất xứ</label>
                <input
                  type="text"
                  value={editing.country || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, country: e.target.value })
                  }
                  className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">Hãng sản xuất</label>
                <input
                  type="text"
                  value={editing.producer || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, producer: e.target.value })
                  }
                  className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">Loại rượu</label>
                <input
                  type="text"
                  value={editing.wineType || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, wineType: e.target.value })
                  }
                  className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">Trạng thái kho</label>
                <select
                  value={editing.stockStatus || "in_stock"}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      stockStatus: e.target.value as Product["stockStatus"],
                    })
                  }
                  className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm"
                >
                  <option value="in_stock">Sẵn hàng</option>
                  <option value="low_stock">Còn ít</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">Nồng độ (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={editing.abv || 14}
                  onChange={(e) =>
                    setEditing({ ...editing, abv: Number(e.target.value) })
                  }
                  className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold">Dung tích (ml)</label>
                <input
                  type="number"
                  value={editing.volume || 750}
                  onChange={(e) =>
                    setEditing({ ...editing, volume: Number(e.target.value) })
                  }
                  className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold">
                  Ảnh sản phẩm (tải lên hoặc dán đường dẫn)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={editing.image || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, image: e.target.value })
                    }
                    placeholder="/images/products/..."
                    className="flex-1 rounded border border-gray-300 px-3 py-1.5 text-xs"
                  />
                  <label className="flex cursor-pointer items-center gap-1.5 rounded border border-gray-300 bg-gray-50 px-3 py-1.5 text-xs font-semibold hover:bg-gray-100">
                    <Upload className="h-3.5 w-3.5 text-[#b30000]" />
                    <span>Tải ảnh</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await uploadImage(f, "products");
                        setEditing({ ...editing, image: url });
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2 border-t pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-700"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#b30000] px-5 py-2 text-xs font-bold text-white hover:bg-[#880000]"
              >
                Lưu sản phẩm
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
