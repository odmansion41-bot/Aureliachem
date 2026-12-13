export interface StatItem {
  value: string;
  label: string;
}

export interface HeroContent {
  eyebrow: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineSuffix: string;
  subheadline: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  videoUrl: string;
  posterUrl: string;
  companyFilmUrl: string;
  companyFilmTitle: string;
  floatingCardTitle: string;
  floatingCardSubtitle: string;
}

export interface HomeContent {
  stats: StatItem[];
  trustBadges: string[];
  categoriesEyebrow: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  productsEyebrow: string;
  productsTitle: string;
  productsSubtitle: string;
  videosEyebrow: string;
  videosTitle: string;
  videosSubtitle: string;
  certEyebrow: string;
  certTitle: string;
  certDescription: string;
  certHighlights: string[];
  globalEyebrow: string;
  globalTitle: string;
  globalSubtitle: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: string;
}

export interface AboutContent {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
  storyEyebrow: string;
  storyTitle: string;
  storyParagraphs: string[];
  missionTitle: string;
  missionText: string;
  visionTitle: string;
  visionText: string;
  valuesTitle: string;
  valuesSubtitle: string;
  values: CoreValue[];
  timelineEyebrow: string;
  timelineTitle: string;
  branchesEyebrow: string;
  branchesTitle: string;
  branchesSubtitle: string;
  stats: StatItem[];
}

export interface InquiryTrack {
  key: "enquiry" | "partnership" | "investment";
  title: string;
  description: string;
  email: string;
  sla: string;
}

export interface ContactContent {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  officeHours: string;
  responseNote: string;
  tracks: InquiryTrack[];
}

export type InquiryType = "enquiry" | "partnership" | "investment";
export type InquiryStatus = "new" | "read" | "replied" | "archived";
