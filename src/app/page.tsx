import { PublicShell } from "@/components/PublicShell";
import { HomePageClient } from "@/components/pages/HomePageClient";
import {
  getSiteSettings,
  getCategories,
  getProducts,
  getVideos,
  getBranches,
} from "@/lib/content";

export const revalidate = 3600;
export const maxDuration = 30;

export default async function HomePage() {
  const [settings, categoryList, productList, videoList, branchList] =
    await Promise.all([
      getSiteSettings(),
      getCategories(),
      getProducts(),
      getVideos(),
      getBranches(),
    ]);

  return (
    <PublicShell>
      <HomePageClient
        companyName={settings.companyName}
        hero={settings.heroJson}
        home={settings.homeJson}
        certBadgeTitle={settings.certBadgeTitle}
        certBadgeSubtitle={settings.certBadgeSubtitle}
        certBadgeCode={settings.certBadgeCode}
        certBadgeStandards={settings.certBadgeStandards}
        certBadgeIssuer={settings.certBadgeIssuer}
        categories={categoryList.map((c) => ({
          id: c.id,
          slug: c.slug,
          name: c.name,
          tagline: c.tagline,
          description: c.description,
          imageUrl: c.imageUrl,
          iconName: c.iconName,
        }))}
        products={productList.map((p) => ({
          id: p.id,
          categoryId: p.categoryId,
          name: p.name,
          slug: p.slug,
          casNumber: p.casNumber,
          purity: p.purity,
          grade: p.grade,
          packaging: p.packaging,
          shortDesc: p.shortDesc,
          description: p.description,
          applications: p.applications,
          imageUrl: p.imageUrl,
          videoUrl: p.videoUrl,
          featured: p.featured,
        }))}
        videos={videoList.map((v) => ({
          id: v.id,
          title: v.title,
          category: v.category,
          description: v.description,
          videoUrl: v.videoUrl,
          posterUrl: v.posterUrl,
          duration: v.duration,
          featured: v.featured,
        }))}
        branches={branchList.map((b) => ({
          id: b.id,
          country: b.country,
          countryCode: b.countryCode,
          city: b.city,
          roleLabel: b.roleLabel,
          establishedYear: b.establishedYear,
          facilitySize: b.facilitySize,
          specialty: b.specialty,
          imageUrl: b.imageUrl,
          isHq: b.isHq,
        }))}
      />
    </PublicShell>
  );
}
