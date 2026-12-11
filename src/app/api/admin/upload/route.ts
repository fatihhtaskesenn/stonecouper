import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminDbClient, getAdminUser } from "@/lib/supabase/server";

const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
]);
const ALLOWED_EXTS = new Set(["png", "jpg", "jpeg", "webp"]);
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

export async function POST(req: Request) {
  const { isAuthorized } = await getAdminUser();
  if (!isAuthorized) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file");
  const folder = ((formData.get("folder") as string) || "uploads").replace(
    /[^a-z0-9-_]/gi,
    ""
  );

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Dosya bulunamadı." }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Yalnızca PNG, JPEG ve WEBP görselleri yüklenebilir." },
      { status: 400 }
    );
  }

  if (file.size > MAX_SIZE_BYTES) {
    return NextResponse.json(
      { error: "Dosya boyutu en fazla 10 MB olabilir." },
      { status: 400 }
    );
  }

  const supabase = await getAdminDbClient();
  const rawExt = file.name.split(".").pop()?.toLowerCase() || "png";
  const ext = ALLOWED_EXTS.has(rawExt) ? rawExt : "png";
  const fileBase = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  if (supabase) {
    const safeName = `${folder}/${fileBase}.${ext}`;
    const { error } = await supabase.storage.from("media").upload(safeName, file, {
      contentType: file.type,
      upsert: false,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("media").getPublicUrl(safeName);

    return NextResponse.json({ url: publicUrl }, { status: 201 });
  }

  // Local / non-Supabase fallback: optimize to WebP when possible
  const buffer = Buffer.from(await file.arrayBuffer());
  let outBuffer: Buffer = buffer;
  let outExt = ext;
  let outMime = file.type;

  if (file.type !== "image/svg+xml") {
    try {
      const sharp = (await import("sharp")).default;
      const maxWidth = folder.includes("phone") ? 640 : 1280;
      outBuffer = await sharp(buffer)
        .resize({ width: maxWidth, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer();
      outExt = "webp";
      outMime = "image/webp";
    } catch {
      // Fallback to raw buffer if sharp fails
    }
  }

  if (!process.env.VERCEL) {
    try {
      const dir = path.join(process.cwd(), "public", "images", "uploads", folder);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const filename = `${fileBase}.${outExt}`;
      fs.writeFileSync(path.join(dir, filename), outBuffer);
      return NextResponse.json(
        { url: `/images/uploads/${folder}/${filename}` },
        { status: 201 }
      );
    } catch {
      // Fall through to data URL if disk write fails
    }
  }

  const dataUrl = `data:${outMime};base64,${outBuffer.toString("base64")}`;
  return NextResponse.json({ url: dataUrl }, { status: 201 });
}
