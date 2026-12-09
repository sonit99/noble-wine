import { NextResponse } from "next/server";
import { getInquiries, saveInquiries } from "@/lib/data";
import type { CustomerInquiry } from "@/types";

export async function GET() {
  return NextResponse.json(getInquiries());
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.phone) {
      return NextResponse.json(
        { error: "Thiếu số điện thoại" },
        { status: 400 }
      );
    }

    const inquiries = getInquiries();
    const item: CustomerInquiry = {
      id: `inq-${Date.now()}`,
      name: body.name || "Khách hàng",
      phone: body.phone,
      productName: body.productName || "",
      productSlug: body.productSlug || "",
      note: body.note || "",
      createdAt: new Date().toISOString(),
      status: "new",
    };

    inquiries.unshift(item);
    saveInquiries(inquiries);
    return NextResponse.json(item, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Không thể lưu yêu cầu: " + String(err) },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, status } = await req.json();
    const inquiries = getInquiries();
    const idx = inquiries.findIndex((i) => i.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Không tìm thấy" }, { status: 404 });
    }
    inquiries[idx].status = status;
    saveInquiries(inquiries);
    return NextResponse.json(inquiries[idx]);
  } catch (err) {
    return NextResponse.json(
      { error: "Lỗi cập nhật: " + String(err) },
      { status: 500 }
    );
  }
}
