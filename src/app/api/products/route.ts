import { NextResponse } from "next/server";
import { getProducts, saveProducts } from "@/lib/data";
import { slugify, CATEGORY_LABELS } from "@/lib/format";
import type { Product } from "@/types";

export async function GET() {
  return NextResponse.json(getProducts());
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<Product>;
    if (!body.name || !body.price) {
      return NextResponse.json(
        { error: "Tên sản phẩm và giá là bắt buộc" },
        { status: 400 }
      );
    }

    const products = getProducts();
    const category = body.category || "vang-y";
    const newProduct: Product = {
      id: `nw-${Date.now()}`,
      slug: body.slug || slugify(body.name) + "-" + Date.now().toString().slice(-4),
      name: body.name,
      category,
      categoryLabel: CATEGORY_LABELS[category] || "Rượu Vang",
      country: body.country || "Ý",
      producer: body.producer || "Đang cập nhật",
      wineType: body.wineType || "Vang đỏ",
      grape: body.grape || "",
      abv: Number(body.abv) || 14,
      volume: Number(body.volume) || 750,
      price: Number(body.price),
      stockStatus: body.stockStatus || "in_stock",
      image: body.image || "",
      featured: Boolean(body.featured),
      description:
        body.description ||
        `${body.name} nhập khẩu chính hãng, phân phối bởi Noble Wine.`,
      tastingNotes: body.tastingNotes || "Hương trái cây chín đậm đà, cân bằng.",
      foodPairing: body.foodPairing || "Thịt đỏ nướng, phô mai, món Âu.",
    };

    products.unshift(newProduct);
    saveProducts(products);
    return NextResponse.json(newProduct, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Không thể thêm sản phẩm: " + String(err) },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as Product;
    const products = getProducts();
    const idx = products.findIndex((p) => p.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Không tìm thấy sản phẩm" }, { status: 404 });
    }
    products[idx] = {
      ...products[idx],
      ...body,
      categoryLabel: CATEGORY_LABELS[body.category] || products[idx].categoryLabel,
    };
    saveProducts(products);
    return NextResponse.json(products[idx]);
  } catch (err) {
    return NextResponse.json(
      { error: "Không thể cập nhật: " + String(err) },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Thiếu ID" }, { status: 400 });
    }
    const products = getProducts().filter((p) => p.id !== id);
    saveProducts(products);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: "Không thể xóa: " + String(err) },
      { status: 500 }
    );
  }
}
