import type { Metadata } from "next";
import { PublicShell } from "@/components/PublicShell";
import { AboutPageClient } from "@/components/pages/AboutPageClient";
import { getSiteSettings, getBranches, getMilestones } from "@/lib/content";
import { getYearsInExistence } from "@/lib/utils";

export const revalidate = 3600;
export const maxDuration = 30;

export const metadata: Metadata = {
  title: "About Us",
};

export default async function AboutPage() {
  const [settings, branchList, milestoneList] = await Promise.all([
    getSiteSettings(),
    getBranches(),
    getMilestones(),
  ]);

  return (
    <PublicShell>
      <AboutPageClient
        companyName={settings.companyName}
        foundedYear={settings.foundedYear}
        yearsInExistence={getYearsInExistence(settings.foundedYear)}
        certBadgeTitle={settings.certBadgeTitle}
        certBadgeSubtitle={settings.certBadgeSubtitle}
        certBadgeCode={settings.certBadgeCode}
        about={settings.aboutJson}
        branches={branchList.map((b) => ({
          id: b.id,
          country: b.country,
          countryCode: b.countryCode,
          city: b.city,
          roleLabel: b.roleLabel,
          address: b.address,
          phone: b.phone,
          email: b.email,
          establishedYear: b.establishedYear,
          facilitySize: b.facilitySize,
          specialty: b.specialty,
          imageUrl: b.imageUrl,
          mapX: b.mapX,
          mapY: b.mapY,
          isHq: b.isHq,
        }))}
        milestones={milestoneList.map((m) => ({
          id: m.id,
          year: m.year,
          title: m.title,
          description: m.description,
        }))}
      />
    </PublicShell>
  );
}
