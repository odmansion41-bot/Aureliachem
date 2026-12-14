import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { branches } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getAdminSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const schema = z.object({
  country: z.string().trim().min(1).max(100).optional(),
  countryCode: z.string().trim().min(1).max(10).optional(),
  city: z.string().trim().min(1).max(120).optional(),
  roleLabel: z.string().trim().min(1).max(160).optional(),
  address: z.string().trim().min(1).max(300).optional(),
  phone: z.string().trim().min(1).max(80).optional(),
  email: z.string().trim().email().max(160).optional(),
  establishedYear: z.coerce.number().int().min(1800).max(2100).optional(),
  facilitySize: z.string().trim().min(1).max(120).optional(),
  specialty: z.string().trim().min(1).max(600).optional(),
  imageUrl: z.string().trim().min(1).max(500).optional(),
  mapX: z.coerce.number().min(0).max(100).optional(),
  mapY: z.coerce.number().min(0).max(100).optional(),
  isHq: z.boolean().optional(),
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
  const [updated] = await db.update(branches).set(parsed.data).where(eq(branches.id, id)).returning();
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/policies");
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  await db.delete(branches).where(eq(branches.id, id));
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/policies");
  return NextResponse.json({ ok: true });
}
