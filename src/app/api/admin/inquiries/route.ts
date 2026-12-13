import { NextResponse } from "next/server";
import { z } from "zod";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { getInquiries } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const rows = await getInquiries();
  const res = NextResponse.json(
    rows.map((i) => ({
      id: i.id,
      referenceCode: i.referenceCode,
      type: i.type,
      fullName: i.fullName,
      email: i.email,
      phone: i.phone,
      company: i.company,
      country: i.country,
      productInterest: i.productInterest,
      subject: i.subject,
      message: i.message,
      status: i.status,
      adminNotes: i.adminNotes ?? "",
      createdAt: i.createdAt.toISOString(),
    }))
  );
  res.headers.set("Cache-Control", "no-store");
  return res;
}

const bulkSchema = z.object({
  action: z.enum(["mark_all_read"]),
  type: z.enum(["all", "enquiry", "partnership", "investment"]).optional(),
});

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown = {};
  try {
    body = await req.json();
  } catch {
    body = { action: "mark_all_read" };
  }

  const parsed = bulkSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const t = parsed.data.type;
  if (t && t !== "all") {
    await db
      .update(inquiries)
      .set({ status: "read" })
      .where(and(eq(inquiries.status, "new"), eq(inquiries.type, t)));
  } else {
    await db
      .update(inquiries)
      .set({ status: "read" })
      .where(eq(inquiries.status, "new"));
  }

  return NextResponse.json({ ok: true });
}
