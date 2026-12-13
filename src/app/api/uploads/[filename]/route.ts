import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { uploadedFiles } from "@/db/schema";
import { ensureSeeded } from "@/lib/content";

export const dynamic = "force-dynamic";

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

export async function GET(
  _req: Request,
  context: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await context.params;
    const safeName = path.basename(filename);
    if (!/^[a-zA-Z0-9._-]+$/.test(safeName) || safeName !== filename) {
      return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
    }

    const ext = path.extname(safeName).toLowerCase();
    const fallbackMime = MIME_BY_EXT[ext];
    if (!fallbackMime) {
      return NextResponse.json({ error: "Unsupported file" }, { status: 400 });
    }

    // 1. Look up in PostgreSQL (works on Vercel serverless + Neon)
    await ensureSeeded();
    const rows = await db
      .select({
        mimeType: uploadedFiles.mimeType,
        dataBase64: uploadedFiles.dataBase64,
      })
      .from(uploadedFiles)
      .where(eq(uploadedFiles.filename, safeName))
      .limit(1);

    if (rows[0]) {
      const buffer = Buffer.from(rows[0].dataBase64, "base64");
      return new NextResponse(new Uint8Array(buffer), {
        status: 200,
        headers: {
          "Content-Type": rows[0].mimeType || fallbackMime,
          "Content-Length": String(buffer.byteLength),
          "Cache-Control": "public, max-age=31536000, immutable",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }

    // 2. Fallback to legacy local disk upload if running locally
    try {
      const filePath = path.join(process.cwd(), "data", "uploads", safeName);
      const data = await readFile(filePath);
      return new NextResponse(new Uint8Array(data), {
        status: 200,
        headers: {
          "Content-Type": fallbackMime,
          "Content-Length": String(data.byteLength),
          "Cache-Control": "public, max-age=31536000, immutable",
          "X-Content-Type-Options": "nosniff",
        },
      });
    } catch {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }
  } catch (err) {
    console.error("Serve upload error:", err);
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}
