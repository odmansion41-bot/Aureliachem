import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { generateReferenceCode } from "@/lib/utils";
import { ensureSeeded } from "@/lib/content";
import { createNotification } from "@/lib/notifications";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const inquirySchema = z.object({
  type: z.enum(["enquiry", "partnership", "investment"]).default("enquiry"),
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required").max(160),
  phone: z.string().trim().max(60).optional().default(""),
  company: z.string().trim().max(160).optional().default(""),
  country: z.string().trim().max(100).optional().default(""),
  productInterest: z.string().trim().max(200).optional().default(""),
  subject: z.string().trim().min(2, "Subject is required").max(200),
  message: z.string().trim().min(5, "Please include a short message").max(5000),
});

export async function POST(req: Request) {
  try {
    await ensureSeeded();
    const body = await req.json();
    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check your form entries and try again.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode(data.type);

    const [created] = await db
      .insert(inquiries)
      .values({
        referenceCode,
        type: data.type,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        company: data.company,
        country: data.country,
        productInterest: data.productInterest,
        subject: data.subject,
        message: data.message,
        status: "new",
        adminNotes: "",
      })
      .returning({
        id: inquiries.id,
        referenceCode: inquiries.referenceCode,
      });

    const label =
      data.type === "partnership"
        ? "Partnership Request"
        : data.type === "investment"
          ? "Investment Inquiry"
          : "Product Enquiry";

    await createNotification({
      type:
        data.type === "partnership"
          ? "partnership"
          : data.type === "investment"
            ? "investment"
            : "inquiry",
      title: `New ${label}: ${data.subject}`,
      message: `From ${data.fullName}${data.company ? ` (${data.company})` : ""} • ${data.email} • Ref: ${created.referenceCode}`,
      linkTab: "inquiries",
      entityId: created.id,
    });

    return NextResponse.json(
      { ok: true, id: created.id, referenceCode: created.referenceCode },
      { status: 201 }
    );
  } catch (err) {
    console.error("Inquiry creation error:", err);
    return NextResponse.json(
      { error: "Unable to save inquiry right now." },
      { status: 500 }
    );
  }
}
