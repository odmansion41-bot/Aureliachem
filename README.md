# AureliaChem Global — Corporate Website & CMS

Full-stack specialty chemical company website and live CMS admin panel built with **Next.js (App Router)**, **Tailwind CSS**, **PostgreSQL**, and **Drizzle ORM**. Ready for free-tier deployment on **Vercel + Neon + GitHub**.

## Features

- **4 Public Pages**: Home (bright video hero, chemical catalog, production videos, global merchant certification seal), About Us (years in existence, timeline, interactive US/Canada/Japan branch map), Contact Us (Product Enquiries, Partnerships, Investments), and Policies & Compliance (7 editable corporate policies).
- **Full Admin CMS (`/admin`)**: Edit company name, site logo, certification badge, hero & homepage, categories, chemical products, videos, media library, About Us, timeline milestones, branches, Contact page, policies, live Messages Inbox (Enquiries / Partnerships / Investments), Notifications bell, and admin credentials.
- **8-Language Switcher**: English, French, Japanese, Spanish, German, Chinese, Portuguese, and Arabic (RTL) with PostgreSQL translation caching.
- **Installable PWA**: Works across Android, iPhone/iPad, and Desktop with manifest, service worker, offline fallback, and Download App buttons.
- **Serverless-Ready Uploads**: Admin logo/image/clip uploads (up to 4 MB) are stored directly in PostgreSQL (`uploaded_files`) so they persist permanently on Vercel + Neon without needing external paid storage.

## Environment Variables

Copy `.env.example` and set:

- `DATABASE_URL` — PostgreSQL connection string (Neon pooled URL recommended, with `?sslmode=require`).
- `SESSION_SECRET` — Strong random secret (32+ characters) for signing admin JWT sessions.

## Database Initialization

On first request against a fresh PostgreSQL database, the app automatically creates all required tables (`ensureSchema()`) and seeds default content and the initial admin account. You can also run:

```bash
npx drizzle-kit push
npx tsx src/db/seed.ts
```

> **Security note:** After going live, sign in at `/admin` and change the default admin password under **Admin Security**.
