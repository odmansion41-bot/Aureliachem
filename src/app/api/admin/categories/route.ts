import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { getCategories } from "@/lib/content";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  slug: z.string().trim().max(120).optional(),
  tagline: z.string().trim().min(1).max(160),
  description: z.string().trim().min(1).max(1000),
  imageUrl: z.string().trim().min(1).max(500),
  iconName: z.string().trim().max(50).optional().default("FlaskConical"),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await getCategories());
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
    const slug = slugify(d.slug || d.name) || `cat-${Date.now()}`;
    const [created] = await db
      .insert(categories)
      .values({ ...d, slug })
      .returning();
    revalidatePath("/");
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create category (slug may already exist)." }, { status: 400 });
  }
}
