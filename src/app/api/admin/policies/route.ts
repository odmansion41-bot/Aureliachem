import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { policies } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { getPolicies } from "@/lib/content";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const schema = z.object({
  title: z.string().trim().min(1).max(160),
  slug: z.string().trim().max(160).optional(),
  summary: z.string().trim().min(1).max(600),
  content: z.string().trim().min(1).max(20000),
  lastUpdated: z.string().trim().min(1).max(80),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await getPolicies());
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
    const slug = slugify(d.slug || d.title) || `policy-${Date.now()}`;
    const [created] = await db.insert(policies).values({ ...d, slug }).returning();
    revalidatePath("/", "layout");
    revalidatePath("/policies");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create policy (slug may already exist)." }, { status: 400 });
  }
}
