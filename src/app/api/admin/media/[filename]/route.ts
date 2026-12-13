import { NextResponse } from "next/server";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { uploadedFiles } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { ensureSeeded } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function DELETE(
  _req: Request,
  ctx: { params: Promise<{ filename: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { filename } = await ctx.params;
  const safeName = path.basename(filename);
  if (!/^[a-zA-Z0-9._-]+$/.test(safeName) || safeName !== filename) {
    return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
  }

  await ensureSeeded();

  const deleted = await db
    .delete(uploadedFiles)
    .where(eq(uploadedFiles.filename, safeName))
    .returning({ id: uploadedFiles.id });

  let deletedFromDisk = false;
  try {
    const filePath = path.join(process.cwd(), "data", "uploads", safeName);
    await unlink(filePath);
    deletedFromDisk = true;
  } catch {
    // not on disk (expected on Vercel)
  }

  if (deleted.length === 0 && !deletedFromDisk) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
