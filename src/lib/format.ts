export function formatPrice(price: number): string {
  return new Intl.NumberFormat("vi-VN").format(price) + "đ";
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const CATEGORY_LABELS: Record<string, string> = {
  "tat-ca": "Tất cả sản phẩm",
  "vang-y": "Rượu Vang Ý",
  "vang-phap": "Rượu Vang Pháp",
  "vang-chile": "Rượu Vang Chile",
  "champagne-vang-no": "Champagne & Vang Nổ",
  "ruou-manh": "Rượu Mạnh / Whisky",
  "qua-tang": "Hộp Quà & Quà Tặng",
};
