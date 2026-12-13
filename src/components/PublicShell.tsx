import type { ReactNode } from "react";
import { getPublicShellData } from "@/lib/content";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CookieBanner } from "./CookieBanner";

export async function PublicShell({ children }: { children: ReactNode }) {
  const { settings, branches, policies } = await getPublicShellData();

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <SiteHeader
        companyName={settings.companyName}
        tagline={settings.tagline}
        logoUrl={settings.logoUrl}
        certBadgeTitle={settings.certBadgeTitle}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter
        companyName={settings.companyName}
        tagline={settings.tagline}
        logoUrl={settings.logoUrl}
        footerAbout={settings.footerAbout}
        copyrightText={settings.copyrightText}
        primaryEmail={settings.primaryEmail}
        primaryPhone={settings.primaryPhone}
        hqAddress={settings.hqAddress}
        certBadgeTitle={settings.certBadgeTitle}
        certBadgeSubtitle={settings.certBadgeSubtitle}
        certBadgeCode={settings.certBadgeCode}
        branches={branches.map((b) => ({
          id: b.id,
          country: b.country,
          city: b.city,
          phone: b.phone,
          isHq: b.isHq,
        }))}
        policies={policies.map((p) => ({
          id: p.id,
          slug: p.slug,
          title: p.title,
        }))}
      />
      <CookieBanner />
    </div>
  );
}
