"use client";

import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Globe,
  MapPin,
  ShieldCheck,
  Building2,
  Smartphone,
  Download,
} from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import {
  ProductCatalog,
  type CatalogCategory,
  type CatalogProduct,
} from "@/components/ProductCatalog";
import { VideoShowcase, type ShowcaseVideo } from "@/components/VideoShowcase";
import { CertifiedBadge } from "@/components/CertifiedBadge";
import { useLanguage } from "@/components/LanguageProvider";
import { usePwa } from "@/components/PwaProvider";
import type { HeroContent, HomeContent } from "@/lib/types";

interface HomeBranch {
  id: number;
  country: string;
  countryCode: string;
  city: string;
  roleLabel: string;
  establishedYear: number;
  facilitySize: string;
  specialty: string;
  imageUrl: string;
  isHq: boolean;
}

interface HomePageClientProps {
  companyName: string;
  hero: HeroContent;
  home: HomeContent;
  certBadgeTitle: string;
  certBadgeSubtitle: string;
  certBadgeCode: string;
  certBadgeStandards: string;
  certBadgeIssuer: string;
  categories: CatalogCategory[];
  products: CatalogProduct[];
  videos: ShowcaseVideo[];
  branches: HomeBranch[];
}

export function HomePageClient({
  companyName,
  hero,
  home,
  certBadgeTitle,
  certBadgeSubtitle,
  certBadgeCode,
  certBadgeStandards,
  certBadgeIssuer,
  categories,
  products,
  videos,
  branches,
}: HomePageClientProps) {
  const { tx } = useLanguage();
  const { isInstalled, canInstallNatively, triggerInstall, openInstallModal } =
    usePwa();

  return (
    <>
      {/* 1. Bright Interswitch-Inspired Video Hero */}
      <HomeHero
        hero={hero}
        stats={home.stats}
        certTitle={certBadgeTitle}
        certSubtitle={certBadgeSubtitle}
        certCode={certBadgeCode}
      />

      {/* 2. Trust & Accreditation Ribbon */}
      <section className="border-b border-sky-100 bg-white py-5 sm:py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 sm:gap-x-8">
            {home.trustBadges.map((badge) => (
              <div
                key={badge}
                className="inline-flex items-center gap-2 text-[11px] font-bold tracking-wide text-slate-600 uppercase sm:text-xs"
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#0095ff]" />
                <span>{tx(badge)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Categories & Interactive Chemical Catalog */}
      <ProductCatalog
        categories={categories}
        products={products}
        categoriesEyebrow={home.categoriesEyebrow}
        categoriesTitle={home.categoriesTitle}
        categoriesSubtitle={home.categoriesSubtitle}
        productsEyebrow={home.productsEyebrow}
        productsTitle={home.productsTitle}
        productsSubtitle={home.productsSubtitle}
      />

      {/* 4. Production & Lab Video Showcase */}
      <VideoShowcase
        videos={videos}
        eyebrow={home.videosEyebrow}
        title={home.videosTitle}
        subtitle={home.videosSubtitle}
      />

      {/* 5. Certified Global Merchant & Operations Spotlight */}
      <section className="relative overflow-hidden border-y border-sky-100 bg-gradient-to-br from-[#eef6ff] via-white to-[#e9f8fc] py-16 sm:py-24">
        <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-sky-300/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-[2rem] border border-white bg-white/85 p-6 shadow-[0_28px_60px_-25px_rgba(10,31,68,0.16)] backdrop-blur-md sm:p-12 lg:grid-cols-12 lg:gap-12">
            <div className="flex justify-center lg:col-span-5">
              <CertifiedBadge
                variant="seal"
                size="lg"
                title={certBadgeTitle}
                subtitle={certBadgeSubtitle}
                code={certBadgeCode}
                standards={certBadgeStandards}
                issuer={certBadgeIssuer}
              />
            </div>

            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-amber-50 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-amber-800 uppercase">
                {tx(home.certEyebrow)}
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#0a1f44] sm:text-4xl">
                {tx(home.certTitle)}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {tx(home.certDescription)}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {home.certHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl border border-sky-100 bg-[#f7fbff] p-3.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{tx(item)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/policies#global-merchant-compliance-policy"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0a1f44] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0057d9]"
                >
                  {tx("View Compliance Credentials")}
                  <ArrowRight className="rtl-flip h-4 w-4" />
                </Link>
                <span className="font-mono text-xs font-semibold text-slate-500">
                  {tx("Registry No")}: {certBadgeCode}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Global Presence Teaser (US, Canada, Japan) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#0057d9] uppercase">
                <Globe className="h-3.5 w-3.5" />
                {tx(home.globalEyebrow)}
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#0a1f44] sm:text-4xl">
                {tx(home.globalTitle)}
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                {tx(home.globalSubtitle)}
              </p>
            </div>
            <Link
              href="/about#branches"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0057d9] transition hover:gap-2.5"
            >
              {tx("Explore All Branches")} <ArrowRight className="rtl-flip h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-3">
            {branches.map((branch) => (
              <Link
                key={branch.id}
                href="/about#branches"
                className="group overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-[0_14px_34px_-20px_rgba(10,31,68,0.2)] transition duration-300 hover:-translate-y-1 hover:border-sky-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sky-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={branch.imageUrl}
                    alt={`${tx(branch.country)} branch`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f44]/55 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white">
                    <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-[#0a1f44]">
                      {branch.countryCode}
                    </span>
                    <span className="font-display text-base font-bold">
                      {tx(branch.country)}
                    </span>
                  </div>
                  {branch.isHq && (
                    <span className="absolute top-3 right-3 rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-extrabold text-[#0a1f44] uppercase shadow-sm">
                      {tx("Global HQ")}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#0057d9]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {tx(branch.city)} • {tx("Est.")} {branch.establishedYear}
                  </p>
                  <p className="font-display mt-1 text-base font-bold text-[#0a1f44]">
                    {tx(branch.roleLabel)}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {tx(branch.specialty)}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Building2 className="h-3.5 w-3.5 shrink-0 text-sky-500" />
                    {branch.facilitySize}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Downloadable Mobile & Desktop App Strip */}
      <section className="bg-white pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-sky-100 bg-gradient-to-r from-[#f2f8ff] via-white to-[#e9f8fc] p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0057d9] to-[#00b8d9] text-white shadow-md">
                <Smartphone className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold tracking-wider text-[#0057d9] uppercase">
                  {tx("Available on iPhone, Android, iPad & Desktop")}
                </span>
                <h3 className="font-display mt-0.5 text-xl font-extrabold text-[#0a1f44]">
                  {tx("Download the")} {companyName} {tx("App")}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {tx(
                    "Install our app directly to your home screen for instant catalog access, COA requests, and offline browsing."
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                canInstallNatively && !isInstalled
                  ? void triggerInstall()
                  : openInstallModal()
              }
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#0a1f44] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#0057d9] sm:w-auto"
            >
              {isInstalled ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {tx("App Installed")}
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  {tx("Download App")}
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 8. Bright Enterprise CTA Banner */}
      <section className="bg-white pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#0057d9] via-[#0077f0] to-[#00b4d8] px-6 py-12 text-center text-white shadow-[0_30px_70px_-20px_rgba(0,87,217,0.45)] sm:rounded-[2.25rem] sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/15 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-200/20 blur-2xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
                {tx(home.ctaTitle)}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-sky-50 sm:text-base">
                {tx(home.ctaSubtitle)}
              </p>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <Link
                  href="/contact?type=enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0057d9] shadow-lg transition hover:scale-[1.02]"
                >
                  {tx(home.ctaPrimaryLabel)}
                  <ArrowRight className="rtl-flip h-4 w-4" />
                </Link>
                <Link
                  href="/contact?type=partnership"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  {tx(home.ctaSecondaryLabel)}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
