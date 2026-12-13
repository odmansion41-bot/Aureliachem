import type {
  HeroContent,
  HomeContent,
  AboutContent,
  ContactContent,
} from "@/lib/types";

export type InquiryFilterKey = "all" | "enquiry" | "partnership" | "investment";

export type AdminTabKey =
  | "overview"
  | "brand"
  | "homepage"
  | "products"
  | "videos"
  | "media"
  | "about"
  | "timeline"
  | "branches"
  | "contact"
  | "policies"
  | "inquiries"
  | "notifications"
  | "security";

export interface AdminSettingsDTO {
  id: number;
  companyName: string;
  tagline: string;
  logoUrl: string;
  primaryEmail: string;
  partnershipsEmail: string;
  investorsEmail: string;
  primaryPhone: string;
  hqAddress: string;
  footerAbout: string;
  copyrightText: string;
  certBadgeTitle: string;
  certBadgeSubtitle: string;
  certBadgeCode: string;
  certBadgeStandards: string;
  certBadgeIssuer: string;
  foundedYear: number;
  heroJson: HeroContent;
  homeJson: HomeContent;
  aboutJson: AboutContent;
  contactJson: ContactContent;
}

export interface AdminCategoryDTO {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  iconName: string;
  sortOrder: number;
}

export interface AdminProductDTO {
  id: number;
  categoryId: number;
  name: string;
  slug: string;
  casNumber: string;
  purity: string;
  grade: string;
  packaging: string;
  shortDesc: string;
  description: string;
  applications: string;
  imageUrl: string;
  videoUrl: string;
  featured: boolean;
  sortOrder: number;
}

export interface AdminVideoDTO {
  id: number;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  duration: string;
  featured: boolean;
  sortOrder: number;
}

export interface AdminBranchDTO {
  id: number;
  country: string;
  countryCode: string;
  city: string;
  roleLabel: string;
  address: string;
  phone: string;
  email: string;
  establishedYear: number;
  facilitySize: string;
  specialty: string;
  imageUrl: string;
  mapX: number;
  mapY: number;
  isHq: boolean;
  sortOrder: number;
}

export interface AdminMilestoneDTO {
  id: number;
  year: string;
  title: string;
  description: string;
  sortOrder: number;
}

export interface AdminPolicyDTO {
  id: number;
  slug: string;
  title: string;
  summary: string;
  content: string;
  lastUpdated: string;
  sortOrder: number;
}

export interface AdminInquiryDTO {
  id: number;
  referenceCode: string;
  type: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  productInterest: string;
  subject: string;
  message: string;
  status: string;
  adminNotes: string;
  createdAt: string;
}

export interface AdminNotificationDTO {
  id: number;
  type: string;
  title: string;
  message: string;
  linkTab: string;
  entityId: number | null;
  isRead: boolean;
  createdAt: string;
}

export interface AdminMediaDTO {
  filename: string;
  url: string;
  kind: "image" | "video";
  size: number;
  source: "upload" | "builtin";
  createdAt: string;
}

export interface AdminBootstrapPayload {
  adminUsername: string;
  adminDisplayName: string;
  initialSettings: AdminSettingsDTO;
  initialCategories: AdminCategoryDTO[];
  initialProducts: AdminProductDTO[];
  initialVideos: AdminVideoDTO[];
  initialBranches: AdminBranchDTO[];
  initialMilestones: AdminMilestoneDTO[];
  initialPolicies: AdminPolicyDTO[];
  initialInquiries: AdminInquiryDTO[];
  initialNotifications: AdminNotificationDTO[];
}

export const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none";

export const labelCls = "mb-1.5 block text-xs font-bold text-[#0a1f44]";

export const btnPrimaryCls =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0057d9] to-[#0095ff] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110 disabled:opacity-60";

export const btnSecondaryCls =
  "inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50";
