import { NextResponse } from "next/server";
import { getSiteConfig, saveSiteConfig } from "@/lib/data";
import type { SiteConfig } from "@/types";

export async function GET() {
  return NextResponse.json(getSiteConfig());
}

export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as SiteConfig;
    saveSiteConfig(body);
    return NextResponse.json(body);
  } catch (err) {
    return NextResponse.json(
      { error: "Không thể lưu cấu hình: " + String(err) },
      { status: 500 }
    );
  }
}
