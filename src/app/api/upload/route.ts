import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) || "products";

    if (!file) {
      return NextResponse.json({ error: "Không có file" }, { status: 400 });
    }

    const allowedFolders = ["products", "banners", "brand"];
    const targetFolder = allowedFolders.includes(folder) ? folder : "products";

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const ext = path.extname(file.name) || ".png";
    const baseName = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-");
    const fileName = `${baseName}-${Date.now()}${ext}`;

    const uploadDir = path.join(process.cwd(), "public", "images", targetFolder);
    fs.mkdirSync(uploadDir, { recursive: true });
    fs.writeFileSync(path.join(uploadDir, fileName), buffer);

    return NextResponse.json({
      url: `/images/${targetFolder}/${fileName}`,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Tải ảnh thất bại: " + String(err) },
      { status: 500 }
    );
  }
}
