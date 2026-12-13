import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getAdminSession } from "@/lib/auth";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const schema = z.object({
  categoryId: z.coerce.number().int().positive().optional(),
  name: z.string().trim().min(1).max(160).optional(),
  slug: z.string().trim().max(160).optional(),
  casNumber: z.string().trim().max(80).optional(),
  purity: z.string().trim().max(80).optional(),
  grade: z.string().trim().max(120).optional(),
  packaging: z.string().trim().max(160).optional(),
  shortDesc: z.string().trim().min(1).max(400).optional(),
  description: z.string().trim().min(1).max(4000).optional(),
  applications: z.string().trim().max(1000).optional(),
  imageUrl: z.string().trim().min(1).max(500).optional(),
  videoUrl: z.string().trim().max(500).optional(),
  featured: z.boolean().optional(),
  sortOrder: z.coerce.number().int().optional(),
});

export async function PUT(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid data" }, { status: 400 });
    }
    const d = parsed.data;
    const patch: Partial<typeof products.$inferInsert> = {
      ...d,
      updatedAt: new Date(),
    };
    if (d.slug) patch.slug = slugify(d.slug);
    const [updated] = await db.update(products).set(patch).where(eq(products.id, id)).returning();
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    revalidatePath("/");
    return NextResponse.json(updated);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update product." }, { status: 400 });
  }
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  await db.delete(products).where(eq(products.id, id));
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
