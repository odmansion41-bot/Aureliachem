import { NextResponse } from "next/server";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { uploadedFiles } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { ensureSeeded } from "@/lib/content";

export const dynamic = "force-dynamic";

const VIDEO_EXTS = new Set([".mp4", ".webm"]);
const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"]);

// Static fallback list for serverless environments where public/ is served
// from the CDN and may not be present inside the function filesystem.
const BUILTIN_ASSETS: Array<{ filename: string; size: number }> = [
  { filename: "logo-mark.png", size: 1585622 },
  { filename: "hero-poster.jpg", size: 505235 },
  { filename: "about-facility.jpg", size: 656581 },
  { filename: "cat-detergents.jpg", size: 322469 },
  { filename: "cat-soap.jpg", size: 391309 },
  { filename: "cat-cream.jpg", size: 333443 },
  { filename: "cat-skincare.jpg", size: 333788 },
  { filename: "branch-us.jpg", size: 930423 },
  { filename: "branch-canada.jpg", size: 841199 },
  { filename: "branch-japan.jpg", size: 771951 },
];

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureSeeded();

  const items: Array<{
    filename: string;
    url: string;
    kind: "image" | "video";
    size: number;
    source: "upload" | "builtin";
    createdAt: string;
  }> = [];

  const seenUploads = new Set<string>();

  // 1. Database-backed uploads (persistent on Vercel + Neon)
  try {
    const dbRows = await db
      .select({
        filename: uploadedFiles.filename,
        mimeType: uploadedFiles.mimeType,
        size: uploadedFiles.size,
        createdAt: uploadedFiles.createdAt,
      })
      .from(uploadedFiles)
      .orderBy(desc(uploadedFiles.createdAt));

    for (const row of dbRows) {
      seenUploads.add(row.filename);
      items.push({
        filename: row.filename,
        url: `/api/uploads/${row.filename}`,
        kind: row.mimeType.startsWith("video/") ? "video" : "image",
        size: row.size,
        source: "upload",
        createdAt: row.createdAt.toISOString(),
      });
    }
  } catch (err) {
    console.error("Failed to list DB uploads:", err);
  }

  // 2. Any legacy local disk uploads
  const uploadDir = path.join(process.cwd(), "data", "uploads");
  try {
    const names = await readdir(uploadDir);
    for (const name of names) {
      if (seenUploads.has(name)) continue;
      const ext = path.extname(name).toLowerCase();
      if (!IMAGE_EXTS.has(ext) && !VIDEO_EXTS.has(ext)) continue;
      const info = await stat(path.join(uploadDir, name));
      if (!info.isFile()) continue;
      items.push({
        filename: name,
        url: `/api/uploads/${name}`,
        kind: VIDEO_EXTS.has(ext) ? "video" : "image",
        size: info.size,
        source: "upload",
        createdAt: info.mtime.toISOString(),
      });
    }
  } catch {
    // directory does not exist in serverless runtime
  }

  // 3. Built-in public/images assets
  const builtinDir = path.join(process.cwd(), "public", "images");
  let loadedBuiltins = 0;
  try {
    const names = await readdir(builtinDir);
    for (const name of names) {
      const ext = path.extname(name).toLowerCase();
      if (!IMAGE_EXTS.has(ext) && !VIDEO_EXTS.has(ext)) continue;
      const info = await stat(path.join(builtinDir, name));
      if (!info.isFile()) continue;
      loadedBuiltins += 1;
      items.push({
        filename: name,
        url: `/images/${name}`,
        kind: VIDEO_EXTS.has(ext) ? "video" : "image",
        size: info.size,
        source: "builtin",
        createdAt: info.mtime.toISOString(),
      });
    }
  } catch {
    // fallback below
  }

  if (loadedBuiltins === 0) {
    const stamp = "2026-01-01T00:00:00.000Z";
    for (const asset of BUILTIN_ASSETS) {
      items.push({
        filename: asset.filename,
        url: `/images/${asset.filename}`,
        kind: "image",
        size: asset.size,
        source: "builtin",
        createdAt: stamp,
      });
    }
  }

  items.sort((a, b) => {
    if (a.source !== b.source) return a.source === "upload" ? -1 : 1;
    return b.createdAt.localeCompare(a.createdAt);
  });

  const res = NextResponse.json(items);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
