import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getAdminSession } from "@/lib/auth";
import { getSiteSettings } from "@/lib/content";
import { createNotification } from "@/lib/notifications";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const settingsUpdateSchema = z.object({
  companyName: z.string().trim().min(1).max(120).optional(),
  tagline: z.string().trim().max(200).optional(),
  logoUrl: z.string().trim().min(1).max(500).optional(),
  primaryEmail: z.string().trim().email().max(160).optional(),
  partnershipsEmail: z.string().trim().email().max(160).optional(),
  investorsEmail: z.string().trim().email().max(160).optional(),
  primaryPhone: z.string().trim().max(80).optional(),
  hqAddress: z.string().trim().max(300).optional(),
  footerAbout: z.string().trim().max(1000).optional(),
  copyrightText: z.string().trim().max(200).optional(),
  certBadgeTitle: z.string().trim().max(120).optional(),
  certBadgeSubtitle: z.string().trim().max(160).optional(),
  certBadgeCode: z.string().trim().max(80).optional(),
  certBadgeStandards: z.string().trim().max(300).optional(),
  certBadgeIssuer: z.string().trim().max(200).optional(),
  foundedYear: z.coerce.number().int().min(1800).max(2100).optional(),
  heroJson: z.record(z.string(), z.any()).optional(),
  homeJson: z.record(z.string(), z.any()).optional(),
  aboutJson: z.record(z.string(), z.any()).optional(),
  contactJson: z.record(z.string(), z.any()).optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const settings = await getSiteSettings();
  return NextResponse.json(settings);
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = settingsUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid payload" },
        { status: 400 }
      );
    }

    const current = await getSiteSettings();
    const data = parsed.data;

    const [updated] = await db
      .update(siteSettings)
      .set({
        companyName: data.companyName ?? current.companyName,
        tagline: data.tagline ?? current.tagline,
        logoUrl: data.logoUrl ?? current.logoUrl,
        primaryEmail: data.primaryEmail ?? current.primaryEmail,
        partnershipsEmail: data.partnershipsEmail ?? current.partnershipsEmail,
        investorsEmail: data.investorsEmail ?? current.investorsEmail,
        primaryPhone: data.primaryPhone ?? current.primaryPhone,
        hqAddress: data.hqAddress ?? current.hqAddress,
        footerAbout: data.footerAbout ?? current.footerAbout,
        copyrightText: data.copyrightText ?? current.copyrightText,
        certBadgeTitle: data.certBadgeTitle ?? current.certBadgeTitle,
        certBadgeSubtitle: data.certBadgeSubtitle ?? current.certBadgeSubtitle,
        certBadgeCode: data.certBadgeCode ?? current.certBadgeCode,
        certBadgeStandards:
          data.certBadgeStandards ?? current.certBadgeStandards,
        certBadgeIssuer: data.certBadgeIssuer ?? current.certBadgeIssuer,
        foundedYear: data.foundedYear ?? current.foundedYear,
        heroJson: data.heroJson
          ? { ...current.heroJson, ...data.heroJson }
          : current.heroJson,
        homeJson: data.homeJson
          ? { ...current.homeJson, ...data.homeJson }
          : current.homeJson,
        aboutJson: data.aboutJson
          ? { ...current.aboutJson, ...data.aboutJson }
          : current.aboutJson,
        contactJson: data.contactJson
          ? { ...current.contactJson, ...data.contactJson }
          : current.contactJson,
        updatedAt: new Date(),
      })
      .where(eq(siteSettings.id, 1))
      .returning();

    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/policies");
    revalidatePath("/manifest.webmanifest");

    const section = data.heroJson || data.homeJson
      ? "Homepage"
      : data.aboutJson
        ? "About Us"
        : data.contactJson
          ? "Contact Page"
          : "Brand & Identity";
    await createNotification({
      type: "content",
      title: `${section} settings updated`,
      message: `Updated by @${session.username} and published live across the website.`,
      linkTab: data.heroJson || data.homeJson ? "homepage" : data.aboutJson ? "about" : data.contactJson ? "contact" : "brand",
    });

    return NextResponse.json({ ok: true, settings: updated });
  } catch (err) {
    console.error("Settings update error:", err);
    return NextResponse.json(
      { error: "Failed to update settings." },
      { status: 500 }
    );
  }
}
