import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { db } from "@/db";
import { uploadedFiles } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { ensureSeeded } from "@/lib/content";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const ALLOWED_EXTENSIONS = new Map<string, string>([
  ["image/png", ".png"],
  ["image/jpeg", ".jpg"],
  ["image/jpg", ".jpg"],
  ["image/webp", ".webp"],
  ["image/gif", ".gif"],
  ["image/svg+xml", ".svg"],
  ["video/mp4", ".mp4"],
  ["video/webm", ".webm"],
]);

// Stay safely under Vercel's 4.5 MB serverless request payload limit
const MAX_SIZE_BYTES = 4 * 1024 * 1024; // 4 MB

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureSeeded();

    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    if (file.size === 0) {
      return NextResponse.json({ error: "File is empty." }, { status: 400 });
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        {
          error:
            "File exceeds the 4 MB direct upload limit. For larger videos, paste a hosted MP4 URL instead.",
        },
        { status: 400 }
      );
    }

    const ext = ALLOWED_EXTENSIONS.get(file.type);
    if (!ext) {
      return NextResponse.json(
        {
          error:
            "Unsupported file type. Allowed: PNG, JPG, WEBP, GIF, SVG, MP4, WEBM.",
        },
        { status: 400 }
      );
    }

    const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    const dataBase64 = bytes.toString("base64");

    await db.insert(uploadedFiles).values({
      filename,
      mimeType: file.type === "image/jpg" ? "image/jpeg" : file.type,
      size: bytes.byteLength,
      dataBase64,
    });

    return NextResponse.json({
      ok: true,
      url: `/api/uploads/${filename}`,
      filename,
      mimeType: file.type,
      size: bytes.byteLength,
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: "Failed to upload file." },
      { status: 500 }
    );
  }
}
