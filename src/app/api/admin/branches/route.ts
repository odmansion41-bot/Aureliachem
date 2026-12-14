import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { branches } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { getBranches } from "@/lib/content";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const schema = z.object({
  country: z.string().trim().min(1).max(100),
  countryCode: z.string().trim().min(1).max(10),
  city: z.string().trim().min(1).max(120),
  roleLabel: z.string().trim().min(1).max(160),
  address: z.string().trim().min(1).max(300),
  phone: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(160),
  establishedYear: z.coerce.number().int().min(1800).max(2100),
  facilitySize: z.string().trim().min(1).max(120),
  specialty: z.string().trim().min(1).max(600),
  imageUrl: z.string().trim().min(1).max(500),
  mapX: z.coerce.number().min(0).max(100).optional().default(50),
  mapY: z.coerce.number().min(0).max(100).optional().default(40),
  isHq: z.boolean().optional().default(false),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await getBranches());
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid data" }, { status: 400 });
  }
  const [created] = await db.insert(branches).values(parsed.data).returning();
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/policies");
  return NextResponse.json(created, { status: 201 });
}
