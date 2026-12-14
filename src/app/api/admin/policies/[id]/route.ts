import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { policies } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getAdminSession } from "@/lib/auth";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const schema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  slug: z.string().trim().max(160).optional(),
  summary: z.string().trim().min(1).max(600).optional(),
  content: z.string().trim().min(1).max(20000).optional(),
  lastUpdated: z.string().trim().min(1).max(80).optional(),
  sortOrder: z.coerce.number().int().optional(),
});

export async function PUT(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid data" }, { status: 400 });
  }
  const d = parsed.data;
  const patch: Partial<typeof policies.$inferInsert> = { ...d, updatedAt: new Date() };
  if (d.slug) patch.slug = slugify(d.slug);
  const [updated] = await db.update(policies).set(patch).where(eq(policies.id, id)).returning();
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  revalidatePath("/", "layout");
  revalidatePath("/policies");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  await db.delete(policies).where(eq(policies.id, id));
  revalidatePath("/", "layout");
  revalidatePath("/policies");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
  return NextResponse.json({ ok: true });
}
