import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { products } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { getProducts } from "@/lib/content";
import { slugify } from "@/lib/utils";
import { createNotification } from "@/lib/notifications";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const schema = z.object({
  categoryId: z.coerce.number().int().positive(),
  name: z.string().trim().min(1).max(160),
  slug: z.string().trim().max(160).optional(),
  casNumber: z.string().trim().max(80).optional().default(""),
  purity: z.string().trim().max(80).optional().default("99.0%"),
  grade: z.string().trim().max(120).optional().default("Cosmetic / Industrial"),
  packaging: z.string().trim().max(160).optional().default("25 kg / 200 kg Drum"),
  shortDesc: z.string().trim().min(1).max(400),
  description: z.string().trim().min(1).max(4000),
  applications: z.string().trim().max(1000).optional().default(""),
  imageUrl: z.string().trim().min(1).max(500),
  videoUrl: z.string().trim().max(500).optional().default(""),
  featured: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await getProducts());
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid data" }, { status: 400 });
    }
    const d = parsed.data;
    const baseSlug = slugify(d.slug || d.name) || `prod-${Date.now()}`;
    const [created] = await db
      .insert(products)
      .values({ ...d, slug: `${baseSlug}-${Date.now().toString(36).slice(-3)}` })
      .returning();
    await createNotification({
      type: "content",
      title: `New product added: ${created.name}`,
      message: `Added to the chemical catalog by @${session.username}.`,
      linkTab: "products",
      entityId: created.id,
    });
    revalidatePath("/");
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create product." }, { status: 400 });
  }
}
