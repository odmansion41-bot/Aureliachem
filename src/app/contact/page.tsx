import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { ContactPageClient } from "@/components/pages/ContactPageClient";
import { getSiteSettings, getBranches } from "@/lib/content";

export const revalidate = 3600;
export const maxDuration = 30;

export const metadata: Metadata = {
  title: "Contact Us",
};

export default async function ContactPage() {
  const [settings, branchList] = await Promise.all([
    getSiteSettings(),
    getBranches(),
  ]);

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
      />
    </PublicShell>
  );
}
