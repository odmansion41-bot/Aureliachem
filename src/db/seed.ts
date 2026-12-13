import "dotenv/config";
import { db, pool } from "./index";
import {
  adminUsers,
  siteSettings,
  categories,
  products,
  videos,
  branches,
  milestones,
  policies,
  inquiries,
  notifications,
} from "./schema";
import { eq, count } from "drizzle-orm";
import bcrypt from "bcryptjs";
import {
  DEFAULT_SETTINGS,
  DEFAULT_CATEGORIES,
  DEFAULT_PRODUCTS,
  DEFAULT_VIDEOS,
  DEFAULT_BRANCHES,
  DEFAULT_MILESTONES,
  DEFAULT_POLICIES,
} from "./seed-data";

export async function ensureSchema(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id SERIAL PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      display_name TEXT NOT NULL DEFAULT 'Site Administrator',
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS site_settings (
      id INTEGER PRIMARY KEY DEFAULT 1,
      company_name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      logo_url TEXT NOT NULL,
      primary_email TEXT NOT NULL,
      partnerships_email TEXT NOT NULL,
      investors_email TEXT NOT NULL,
      primary_phone TEXT NOT NULL,
      hq_address TEXT NOT NULL,
      footer_about TEXT NOT NULL,
      copyright_text TEXT NOT NULL,
      cert_badge_title TEXT NOT NULL,
      cert_badge_subtitle TEXT NOT NULL,
      cert_badge_code TEXT NOT NULL,
      cert_badge_standards TEXT NOT NULL,
      cert_badge_issuer TEXT NOT NULL,
      founded_year INTEGER NOT NULL DEFAULT 1998,
      hero_json JSONB NOT NULL,
      home_json JSONB NOT NULL,
      about_json JSONB NOT NULL,
      contact_json JSONB NOT NULL,
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      description TEXT NOT NULL,
      image_url TEXT NOT NULL,
      icon_name TEXT NOT NULL DEFAULT 'FlaskConical',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      cas_number TEXT NOT NULL DEFAULT '',
      purity TEXT NOT NULL DEFAULT '99.0%',
      grade TEXT NOT NULL DEFAULT 'Industrial / Cosmetic',
      packaging TEXT NOT NULL DEFAULT '25 kg / 200 kg Drum',
      short_desc TEXT NOT NULL,
      description TEXT NOT NULL,
      applications TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL,
      video_url TEXT NOT NULL DEFAULT '',
      featured BOOLEAN NOT NULL DEFAULT TRUE,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS videos (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      video_url TEXT NOT NULL,
      poster_url TEXT NOT NULL,
      duration TEXT NOT NULL DEFAULT '0:15',
      featured BOOLEAN NOT NULL DEFAULT FALSE,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS branches (
      id SERIAL PRIMARY KEY,
      country TEXT NOT NULL,
      country_code TEXT NOT NULL,
      city TEXT NOT NULL,
      role_label TEXT NOT NULL,
      address TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      established_year INTEGER NOT NULL,
      facility_size TEXT NOT NULL,
      specialty TEXT NOT NULL,
      image_url TEXT NOT NULL,
      map_x DOUBLE PRECISION NOT NULL DEFAULT 50,
      map_y DOUBLE PRECISION NOT NULL DEFAULT 40,
      is_hq BOOLEAN NOT NULL DEFAULT FALSE,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS milestones (
      id SERIAL PRIMARY KEY,
      year TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS policies (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      content TEXT NOT NULL,
      last_updated TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS inquiries (
      id SERIAL PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      company TEXT NOT NULL DEFAULT '',
      country TEXT NOT NULL DEFAULT '',
      product_interest TEXT NOT NULL DEFAULT '',
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
    ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS admin_notes TEXT NOT NULL DEFAULT '';
    CREATE TABLE IF NOT EXISTS notifications (
      id SERIAL PRIMARY KEY,
      type TEXT NOT NULL DEFAULT 'system',
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      link_tab TEXT NOT NULL DEFAULT 'overview',
      entity_id INTEGER,
      is_read BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS translation_cache (
      id SERIAL PRIMARY KEY,
      source_hash TEXT NOT NULL,
      target_lang TEXT NOT NULL,
      source_text TEXT NOT NULL,
      translated_text TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
    CREATE UNIQUE INDEX IF NOT EXISTS translation_cache_hash_lang_idx
      ON translation_cache (source_hash, target_lang);
    CREATE TABLE IF NOT EXISTS uploaded_files (
      id SERIAL PRIMARY KEY,
      filename TEXT NOT NULL UNIQUE,
      mime_type TEXT NOT NULL,
      size INTEGER NOT NULL,
      data_base64 TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);
}

export async function seedDatabase(): Promise<void> {
  await ensureSchema();

  // 1. Seed default admin user (admin / admin123)
  const existingAdmin = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.username, "admin"))
    .limit(1);

  if (existingAdmin.length === 0) {
    const passwordHash = await bcrypt.hash("admin123", 10);
    await db
      .insert(adminUsers)
      .values({
        username: "admin",
        passwordHash,
        displayName: "Site Administrator",
      })
      .onConflictDoNothing();
  }

  // 2. Seed singleton site settings
  const existingSettings = await db
    .select({ id: siteSettings.id })
    .from(siteSettings)
    .where(eq(siteSettings.id, 1))
    .limit(1);

  if (existingSettings.length === 0) {
    await db.insert(siteSettings).values(DEFAULT_SETTINGS).onConflictDoNothing();
  }

  // 3. Seed categories
  const [{ value: catCount }] = await db
    .select({ value: count() })
    .from(categories);

  if (catCount === 0) {
    for (const cat of DEFAULT_CATEGORIES) {
      await db.insert(categories).values(cat).onConflictDoNothing();
    }
  }

  // 4. Seed products
  const [{ value: prodCount }] = await db
    .select({ value: count() })
    .from(products);

  if (prodCount === 0) {
    const allCats = await db.select().from(categories);
    const catBySlug = new Map(allCats.map((c) => [c.slug, c.id]));

    for (const prod of DEFAULT_PRODUCTS) {
      const categoryId = catBySlug.get(prod.categorySlug);
      if (!categoryId) continue;
      const { categorySlug: _omit, ...rest } = prod;
      void _omit;
      await db
        .insert(products)
        .values({ ...rest, categoryId })
        .onConflictDoNothing();
    }
  }

  // 5. Seed videos
  const [{ value: vidCount }] = await db.select({ value: count() }).from(videos);
  if (vidCount === 0) {
    await db.insert(videos).values(DEFAULT_VIDEOS);
  }

  // 6. Seed branches (US, Canada, Japan)
  const [{ value: branchCount }] = await db
    .select({ value: count() })
    .from(branches);
  if (branchCount === 0) {
    await db.insert(branches).values(DEFAULT_BRANCHES);
  }

  // 7. Seed milestones
  const [{ value: mileCount }] = await db
    .select({ value: count() })
    .from(milestones);
  if (mileCount === 0) {
    await db.insert(milestones).values(DEFAULT_MILESTONES);
  }

  // 8. Seed policies
  const [{ value: polCount }] = await db
    .select({ value: count() })
    .from(policies);
  if (polCount === 0) {
    for (const pol of DEFAULT_POLICIES) {
      await db.insert(policies).values(pol).onConflictDoNothing();
    }
  }

  // 9. Seed starter sample inquiries (only on fresh install or direct CLI seed)
  const shouldSeedSampleInquiries =
    existingSettings.length === 0 ||
    (typeof process !== "undefined" &&
      Boolean(process.argv[1]?.endsWith("seed.ts")));
  if (shouldSeedSampleInquiries) {
    const [{ value: inqCount }] = await db
      .select({ value: count() })
      .from(inquiries);
    if (inqCount === 0) {
      const inserted = await db
        .insert(inquiries)
        .values([
          {
            referenceCode: "ACG-INV-10482",
            type: "investment",
            fullName: "Kenji Takahashi",
            email: "k.takahashi@kansaicapital.example",
            phone: "+81 6-5550-0199",
            company: "Kansai Industrial Capital",
            country: "Japan",
            productInterest: "Series Expansion / $12M–$20M Equity",
            subject: "APAC Skincare Actives Plant Expansion Investment",
            message:
              "Hello Executive Team,\n\nWe are reviewing specialty chemical manufacturers with certified GMP operations in Japan and North America. Could you share your latest investor deck, ESG summary, and projected capacity roadmap for the Osaka bio-fermentation facility?\n\nBest regards,\nKenji Takahashi",
            status: "new",
            adminNotes: "Sample starter message — delete anytime once live.",
          },
          {
            referenceCode: "ACG-PRT-10481",
            type: "partnership",
            fullName: "Claire Beaumont",
            email: "c.beaumont@nordiccare.example",
            phone: "+1 (416) 555-0147",
            company: "NordicCare Distribution Inc.",
            country: "Canada",
            productInterest: "Authorized Regional Distribution (Ontario & Quebec)",
            subject: "Distribution Partnership for Soap Noodles & Emulsifiers",
            message:
              "Hi Partnerships Desk,\n\nWe distribute cosmetic and home-care raw materials to 85+ contract manufacturers across Eastern Canada. We would like to discuss becoming an authorized distributor for your RSPO Soap Noodles 80/20 and Emulsifying Wax NF lines.\n\nRegards,\nClaire Beaumont",
            status: "new",
            adminNotes: "Sample starter message — delete anytime once live.",
          },
          {
            referenceCode: "ACG-ENQ-10480",
            type: "enquiry",
            fullName: "Marcus Rivera",
            email: "procurement@brightwash.example",
            phone: "+1 (713) 555-0183",
            company: "BrightWash Home Care LLC",
            country: "United States",
            productInterest: "SLES 70% & LABSA 96%",
            subject: "Bulk Quote & COA Request — 40 MT Monthly",
            message:
              "Hello,\n\nPlease send current FOB Houston pricing, MOQ, lead time, and the latest COA/SDS documents for SLES 70% (IBC totes) and LABSA 96% (215 kg drums). Estimated monthly requirement is 40 MT combined.\n\nThank you,\nMarcus Rivera",
            status: "new",
            adminNotes: "Sample starter message — delete anytime once live.",
          },
        ])
        .onConflictDoNothing()
        .returning({
          id: inquiries.id,
          type: inquiries.type,
          subject: inquiries.subject,
          fullName: inquiries.fullName,
          company: inquiries.company,
          referenceCode: inquiries.referenceCode,
        });

      for (const row of inserted) {
        const label =
          row.type === "investment"
            ? "Investment Inquiry"
            : row.type === "partnership"
              ? "Partnership Request"
              : "Product Enquiry";
        await db.insert(notifications).values({
          type:
            row.type === "investment"
              ? "investment"
              : row.type === "partnership"
                ? "partnership"
                : "inquiry",
          title: `New ${label}: ${row.subject}`,
          message: `From ${row.fullName}${row.company ? ` (${row.company})` : ""} • Ref: ${row.referenceCode}`,
          linkTab: "inquiries",
          entityId: row.id,
          isRead: false,
        });
      }
    }
  }

  // 10. Seed starter system notifications
  const [{ value: notifCount }] = await db
    .select({ value: count() })
    .from(notifications)
    .where(eq(notifications.type, "system"));
  if (notifCount === 0) {
    await db.insert(notifications).values([
      {
        type: "system",
        title: "Welcome to your enhanced CMS Admin Panel",
        message:
          "Manage your company name, logo, chemical catalog, videos, global branches, policies, media library, and live inquiries from one place.",
        linkTab: "overview",
        isRead: false,
      },
      {
        type: "content",
        title: "Global Merchant Certification Active",
        message:
          "Certificate GMO-INT-1998-8492 is verified and displayed across the homepage, about page, policies hub, and footer.",
        linkTab: "brand",
        isRead: false,
      },
      {
        type: "system",
        title: "Multi-Language & Installable PWA Enabled",
        message:
          "Visitors can now switch between 8 global languages and install the app directly on Android, iPhone, iPad, and desktop.",
        linkTab: "overview",
        isRead: false,
      },
    ]);
  }
}

const isDirectRun =
  typeof process !== "undefined" &&
  process.argv[1] &&
  process.argv[1].endsWith("seed.ts");

if (isDirectRun) {
  seedDatabase()
    .then(() => {
      console.log("Database seeded successfully.");
      process.exit(0);
    })
    .catch((err) => {
      console.error("Failed to seed database:", err);
      process.exit(1);
    });
}
