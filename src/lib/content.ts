import { cache } from "react";
import { db } from "@/db";
import {
  siteSettings,
  categories,
  products,
  videos,
  branches,
  milestones,
  policies,
  inquiries,
  notifications,
} from "@/db/schema";
import { asc, desc, eq } from "drizzle-orm";
import { seedDatabase } from "@/db/seed";
import { DEFAULT_SETTINGS } from "@/db/seed-data";

const globalForSeed = globalThis as typeof globalThis & {
  __aureliachemSeeded?: boolean;
  __aureliachemSeedPromise?: Promise<void> | null;
};

/**
 * Fast cold-start guard: performs a single lightweight primary-key lookup
 * instead of running DDL + 10 COUNT(*) queries on every serverless cold start.
 * Only executes the full schema + seed routine when the database is empty or
 * tables do not exist yet.
 */
export async function ensureSeeded(): Promise<void> {
  if (globalForSeed.__aureliachemSeeded) return;
  if (!globalForSeed.__aureliachemSeedPromise) {
    globalForSeed.__aureliachemSeedPromise = (async () => {
      try {
        const existing = await db
          .select({ id: siteSettings.id })
          .from(siteSettings)
          .where(eq(siteSettings.id, 1))
          .limit(1);
        if (existing.length > 0) {
          globalForSeed.__aureliachemSeeded = true;
          return;
        }
      } catch {
        // Table likely doesn't exist yet on a brand-new database — fall through to seedDatabase()
      }
      await seedDatabase();
      globalForSeed.__aureliachemSeeded = true;
    })().catch((err) => {
      globalForSeed.__aureliachemSeedPromise = null;
      throw err;
    });
  }
  await globalForSeed.__aureliachemSeedPromise;
}

// React cache() deduplicates identical reads within a single SSR/ISR render pass
// (e.g. generateMetadata + RootLayout + PublicShell + Page share one DB query).
export const getSiteSettings = cache(async () => {
  await ensureSeeded();
  const rows = await db
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.id, 1))
    .limit(1);
  if (rows.length === 0) {
    return {
      ...DEFAULT_SETTINGS,
      updatedAt: new Date(),
    };
  }
  return rows[0];
});

export const getCategories = cache(async () => {
  await ensureSeeded();
  return db
    .select()
    .from(categories)
    .orderBy(asc(categories.sortOrder), asc(categories.id));
});

export const getProducts = cache(async () => {
  await ensureSeeded();
  return db
    .select()
    .from(products)
    .orderBy(asc(products.sortOrder), asc(products.id));
});

export const getVideos = cache(async () => {
  await ensureSeeded();
  return db
    .select()
    .from(videos)
    .orderBy(asc(videos.sortOrder), asc(videos.id));
});

export const getBranches = cache(async () => {
  await ensureSeeded();
  return db
    .select()
    .from(branches)
    .orderBy(asc(branches.sortOrder), asc(branches.id));
});

export const getBranchSummaries = cache(async () => {
  await ensureSeeded();
  return db
    .select({
      id: branches.id,
      country: branches.country,
      city: branches.city,
      phone: branches.phone,
      isHq: branches.isHq,
    })
    .from(branches)
    .orderBy(asc(branches.sortOrder), asc(branches.id));
});

export const getMilestones = cache(async () => {
  await ensureSeeded();
  return db
    .select()
    .from(milestones)
    .orderBy(asc(milestones.sortOrder), asc(milestones.id));
});

export const getPolicies = cache(async () => {
  await ensureSeeded();
  return db
    .select()
    .from(policies)
    .orderBy(asc(policies.sortOrder), asc(policies.id));
});

export const getPolicySummaries = cache(async () => {
  await ensureSeeded();
  return db
    .select({
      id: policies.id,
      slug: policies.slug,
      title: policies.title,
    })
    .from(policies)
    .orderBy(asc(policies.sortOrder), asc(policies.id));
});

export async function getInquiries() {
  await ensureSeeded();
  return db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
}

export async function getNotifications(limit = 100) {
  await ensureSeeded();
  return db
    .select()
    .from(notifications)
    .orderBy(desc(notifications.createdAt))
    .limit(limit);
}

export const getPublicShellData = cache(async () => {
  const [settings, branchList, policyList] = await Promise.all([
    getSiteSettings(),
    getBranchSummaries(),
    getPolicySummaries(),
  ]);
  return { settings, branches: branchList, policies: policyList };
});

export async function getAdminBootstrapData(session: {
  username: string;
  displayName: string;
}) {
  const [
    settings,
    categoryList,
    productList,
    videoList,
    branchList,
    milestoneList,
    policyList,
    inquiryList,
    notificationList,
  ] = await Promise.all([
    getSiteSettings(),
    getCategories(),
    getProducts(),
    getVideos(),
    getBranches(),
    getMilestones(),
    getPolicies(),
    getInquiries(),
    getNotifications(100),
  ]);

  return {
    adminUsername: session.username,
    adminDisplayName: session.displayName,
    initialSettings: {
      id: settings.id,
      companyName: settings.companyName,
      tagline: settings.tagline,
      logoUrl: settings.logoUrl,
      primaryEmail: settings.primaryEmail,
      partnershipsEmail: settings.partnershipsEmail,
      investorsEmail: settings.investorsEmail,
      primaryPhone: settings.primaryPhone,
      hqAddress: settings.hqAddress,
      footerAbout: settings.footerAbout,
      copyrightText: settings.copyrightText,
      certBadgeTitle: settings.certBadgeTitle,
      certBadgeSubtitle: settings.certBadgeSubtitle,
      certBadgeCode: settings.certBadgeCode,
      certBadgeStandards: settings.certBadgeStandards,
      certBadgeIssuer: settings.certBadgeIssuer,
      foundedYear: settings.foundedYear,
      heroJson: settings.heroJson,
      homeJson: settings.homeJson,
      aboutJson: settings.aboutJson,
      contactJson: settings.contactJson,
    },
    initialCategories: categoryList.map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      tagline: c.tagline,
      description: c.description,
      imageUrl: c.imageUrl,
      iconName: c.iconName,
      sortOrder: c.sortOrder,
    })),
    initialProducts: productList.map((p) => ({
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
      sortOrder: p.sortOrder,
    })),
    initialVideos: videoList.map((v) => ({
      id: v.id,
      title: v.title,
      category: v.category,
      description: v.description,
      videoUrl: v.videoUrl,
      posterUrl: v.posterUrl,
      duration: v.duration,
      featured: v.featured,
      sortOrder: v.sortOrder,
    })),
    initialBranches: branchList.map((b) => ({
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
      sortOrder: b.sortOrder,
    })),
    initialMilestones: milestoneList.map((m) => ({
      id: m.id,
      year: m.year,
      title: m.title,
      description: m.description,
      sortOrder: m.sortOrder,
    })),
    initialPolicies: policyList.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      summary: p.summary,
      content: p.content,
      lastUpdated: p.lastUpdated,
      sortOrder: p.sortOrder,
    })),
    initialInquiries: inquiryList.map((i) => ({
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
    })),
    initialNotifications: notificationList.map((n) => ({
      id: n.id,
      type: n.type,
      title: n.title,
      message: n.message,
      linkTab: n.linkTab,
      entityId: n.entityId,
      isRead: n.isRead,
      createdAt: n.createdAt.toISOString(),
    })),
  };
}
