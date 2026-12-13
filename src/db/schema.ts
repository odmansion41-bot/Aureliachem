import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  doublePrecision,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import type {
  HeroContent,
  HomeContent,
  AboutContent,
  ContactContent,
} from "@/lib/types";

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  displayName: text("display_name").notNull().default("Site Administrator"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: integer("id").primaryKey().default(1),
  companyName: text("company_name").notNull(),
  tagline: text("tagline").notNull(),
  logoUrl: text("logo_url").notNull(),
  primaryEmail: text("primary_email").notNull(),
  partnershipsEmail: text("partnerships_email").notNull(),
  investorsEmail: text("investors_email").notNull(),
  primaryPhone: text("primary_phone").notNull(),
  hqAddress: text("hq_address").notNull(),
  footerAbout: text("footer_about").notNull(),
  copyrightText: text("copyright_text").notNull(),
  certBadgeTitle: text("cert_badge_title").notNull(),
  certBadgeSubtitle: text("cert_badge_subtitle").notNull(),
  certBadgeCode: text("cert_badge_code").notNull(),
  certBadgeStandards: text("cert_badge_standards").notNull(),
  certBadgeIssuer: text("cert_badge_issuer").notNull(),
  foundedYear: integer("founded_year").notNull().default(1998),
  heroJson: jsonb("hero_json").$type<HeroContent>().notNull(),
  homeJson: jsonb("home_json").$type<HomeContent>().notNull(),
  aboutJson: jsonb("about_json").$type<AboutContent>().notNull(),
  contactJson: jsonb("contact_json").$type<ContactContent>().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  iconName: text("icon_name").notNull().default("FlaskConical"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id")
    .notNull()
    .references(() => categories.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  casNumber: text("cas_number").notNull().default(""),
  purity: text("purity").notNull().default("99.0%"),
  grade: text("grade").notNull().default("Industrial / Cosmetic"),
  packaging: text("packaging").notNull().default("25 kg / 200 kg Drum"),
  shortDesc: text("short_desc").notNull(),
  description: text("description").notNull(),
  applications: text("applications").notNull().default(""),
  imageUrl: text("image_url").notNull(),
  videoUrl: text("video_url").notNull().default(""),
  featured: boolean("featured").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  videoUrl: text("video_url").notNull(),
  posterUrl: text("poster_url").notNull(),
  duration: text("duration").notNull().default("0:15"),
  featured: boolean("featured").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const branches = pgTable("branches", {
  id: serial("id").primaryKey(),
  country: text("country").notNull(),
  countryCode: text("country_code").notNull(),
  city: text("city").notNull(),
  roleLabel: text("role_label").notNull(),
  address: text("address").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  establishedYear: integer("established_year").notNull(),
  facilitySize: text("facility_size").notNull(),
  specialty: text("specialty").notNull(),
  imageUrl: text("image_url").notNull(),
  mapX: doublePrecision("map_x").notNull().default(50),
  mapY: doublePrecision("map_y").notNull().default(40),
  isHq: boolean("is_hq").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const milestones = pgTable("milestones", {
  id: serial("id").primaryKey(),
  year: text("year").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const policies = pgTable("policies", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  content: text("content").notNull(),
  lastUpdated: text("last_updated").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  referenceCode: text("reference_code").notNull().unique(),
  type: text("type").notNull(), // enquiry | partnership | investment
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  company: text("company").notNull().default(""),
  country: text("country").notNull().default(""),
  productInterest: text("product_interest").notNull().default(""),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("new"), // new | read | replied | archived
  adminNotes: text("admin_notes").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  type: text("type").notNull().default("system"), // inquiry | partnership | investment | content | security | system
  title: text("title").notNull(),
  message: text("message").notNull(),
  linkTab: text("link_tab").notNull().default("overview"),
  entityId: integer("entity_id"),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const translationCache = pgTable(
  "translation_cache",
  {
    id: serial("id").primaryKey(),
    sourceHash: text("source_hash").notNull(),
    targetLang: text("target_lang").notNull(),
    sourceText: text("source_text").notNull(),
    translatedText: text("translated_text").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("translation_cache_hash_lang_idx").on(
      table.sourceHash,
      table.targetLang
    ),
  ]
);

export const uploadedFiles = pgTable("uploaded_files", {
  id: serial("id").primaryKey(),
  filename: text("filename").notNull().unique(),
  mimeType: text("mime_type").notNull(),
  size: integer("size").notNull(),
  dataBase64: text("data_base64").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
