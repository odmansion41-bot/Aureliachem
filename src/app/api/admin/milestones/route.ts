import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { milestones } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { getMilestones } from "@/lib/content";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const schema = z.object({
  year: z.string().trim().min(1).max(30),
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().min(1).max(1000),
  sortOrder: z.coerce.number().int().optional().default(0),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await getMilestones());
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid data" }, { status: 400 });
  }
  const [created] = await db.insert(milestones).values(parsed.data).returning();
  revalidatePath("/about");
  return NextResponse.json(created, { status: 201 });
}
