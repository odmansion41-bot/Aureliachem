import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { PoliciesPageClient } from "@/components/pages/PoliciesPageClient";
import { getSiteSettings, getPolicies } from "@/lib/content";

export const revalidate = 3600;
export const maxDuration = 30;

export const metadata: Metadata = {
  title: "Policies & Compliance",
};

export default async function PoliciesPage() {
  const [settings, policyList] = await Promise.all([
    getSiteSettings(),
    getPolicies(),
  ]);

  return (
    <PublicShell>
      <PoliciesPageClient
        companyName={settings.companyName}
        certBadgeTitle={settings.certBadgeTitle}
        certBadgeSubtitle={settings.certBadgeSubtitle}
        certBadgeCode={settings.certBadgeCode}
        certBadgeStandards={settings.certBadgeStandards}
        certBadgeIssuer={settings.certBadgeIssuer}
        policies={policyList.map((p) => ({
          id: p.id,
          slug: p.slug,
          title: p.title,
          summary: p.summary,
          content: p.content,
          lastUpdated: p.lastUpdated,
        }))}
      />
    </PublicShell>
  );
}
