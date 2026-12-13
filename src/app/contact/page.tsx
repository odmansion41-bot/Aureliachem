import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { ContactPageClient } from "@/components/pages/ContactPageClient";
import { getSiteSettings, getBranches } from "@/lib/content";
import type { InquiryType } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
};

interface ContactPageProps {
  searchParams: Promise<{ type?: string; product?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [settings, branchList, params] = await Promise.all([
    getSiteSettings(),
    getBranches(),
    searchParams,
  ]);

  const rawType = params.type;
  const initialType: InquiryType =
    rawType === "partnership" || rawType === "investment"
      ? rawType
      : "enquiry";
  const initialProduct =
    typeof params.product === "string" ? params.product : "";

  return (
    <PublicShell>
      <ContactPageClient
        contact={settings.contactJson}
        primaryEmail={settings.primaryEmail}
        partnershipsEmail={settings.partnershipsEmail}
        investorsEmail={settings.investorsEmail}
        primaryPhone={settings.primaryPhone}
        certBadgeTitle={settings.certBadgeTitle}
        certBadgeSubtitle={settings.certBadgeSubtitle}
        certBadgeCode={settings.certBadgeCode}
        branches={branchList.map((b) => ({
          id: b.id,
          country: b.country,
          city: b.city,
          address: b.address,
          phone: b.phone,
          email: b.email,
          isHq: b.isHq,
        }))}
        initialType={initialType}
        initialProduct={initialProduct}
      />
    </PublicShell>
  );
}
