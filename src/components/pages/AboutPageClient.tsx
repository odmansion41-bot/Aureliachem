"use client";

import Link from "next/link";
import {
  ShieldCheck,
  Leaf,
  FlaskConical,
  Globe,
  Target,
  Eye,
  MapPin,
  Phone,
  Mail,
  Building2,
  Calendar,
  ArrowRight,
  Award,
} from "lucide-react";
import { CertifiedBadge } from "@/components/CertifiedBadge";
import { WorldBranchesMap } from "@/components/WorldBranchesMap";
import { useLanguage } from "@/components/LanguageProvider";
import type { AboutContent } from "@/lib/types";

interface AboutBranch {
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
}

interface AboutMilestone {
  id: number;
  year: string;
  title: string;
  description: string;
}

interface AboutPageClientProps {
  companyName: string;
  foundedYear: number;
  yearsInExistence: number;
  certBadgeTitle: string;
  certBadgeSubtitle: string;
  certBadgeCode: string;
  about: AboutContent;
  branches: AboutBranch[];
  milestones: AboutMilestone[];
}

function ValueIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "Leaf":
      return <Leaf className={className} />;
    case "FlaskConical":
      return <FlaskConical className={className} />;
    case "Globe":
      return <Globe className={className} />;
    default:
      return <ShieldCheck className={className} />;
  }
}

export function AboutPageClient({
  companyName,
  foundedYear,
  yearsInExistence,
  certBadgeTitle,
  certBadgeSubtitle,
  certBadgeCode,
  about,
  branches,
  milestones,
}: AboutPageClientProps) {
  const { tx } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-sky-100 bg-gradient-to-br from-white via-[#f3f9ff] to-[#e7f4fd] py-14 sm:py-24">
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-bold tracking-[0.12em] text-[#0057d9] uppercase shadow-xs">
                <Award className="h-3.5 w-3.5 text-amber-500" />
                {tx(about.heroEyebrow)}
              </span>

              <h1 className="font-display mt-5 text-3xl leading-[1.1] font-extrabold tracking-tight text-[#0a1f44] sm:text-5xl">
                {tx(about.heroTitle)}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                {tx(about.heroSubtitle)}
              </p>

              {/* Prominent Years-in-Existence Badge */}
              <div className="mt-8 inline-flex flex-wrap items-center gap-4 rounded-3xl border border-sky-100 bg-white p-4 shadow-[0_18px_40px_-22px_rgba(10,31,68,0.2)] sm:gap-5 sm:p-5">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display bg-gradient-to-r from-[#0057d9] to-[#00b8d9] bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">
                    {yearsInExistence}+
                  </span>
                  <span className="text-sm font-bold text-[#0a1f44]">
                    {tx("Years")}
                  </span>
                </div>
                <div className="hidden h-10 w-px bg-sky-100 sm:block" />
                <div>
                  <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    {tx("In Continuous Operation")}
                  </p>
                  <p className="font-display text-sm font-bold text-[#0a1f44]">
                    {tx("Established")} {foundedYear} • {branches.length}{" "}
                    {tx("Global Branches")}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border-4 border-white shadow-[0_28px_60px_-20px_rgba(10,31,68,0.24)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={about.heroImageUrl || "/images/about-facility.jpg"}
                  alt={`${companyName} manufacturing facility`}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-4 sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0">
                <CertifiedBadge
                  variant="sticker"
                  title={certBadgeTitle}
                  subtitle={certBadgeSubtitle}
                  code={certBadgeCode}
                />
              </div>
            </div>
          </div>

          {/* Key Stats */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-3xl border border-sky-100 bg-white p-5 shadow-sm sm:mt-16 sm:p-6 lg:grid-cols-4 lg:divide-x lg:divide-sky-100">
            {about.stats.map((s, idx) => (
              <div key={`${s.label}-${idx}`} className="px-2 text-center sm:px-4">
                <p className="font-display text-2xl font-extrabold text-[#0057d9] sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">
                  {tx(s.label)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story + Mission & Vision */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#0057d9] uppercase">
                {tx(about.storyEyebrow)}
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#0a1f44] sm:text-4xl">
                {tx(about.storyTitle)}
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {about.storyParagraphs.map((para, i) => (
                  <p key={i}>{tx(para)}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-3xl border border-sky-100 bg-gradient-to-br from-[#f4f9ff] to-white p-6 shadow-xs sm:p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0057d9] text-white shadow-sm">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-xl font-extrabold text-[#0a1f44]">
                  {tx(about.missionTitle)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {tx(about.missionText)}
                </p>
              </div>

              <div className="rounded-3xl border border-cyan-100 bg-gradient-to-br from-[#eefbfd] to-white p-6 shadow-xs sm:p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#00b8d9] text-white shadow-sm">
                  <Eye className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-xl font-extrabold text-[#0a1f44]">
                  {tx(about.visionTitle)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {tx(about.visionText)}
                </p>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-16 sm:mt-20">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-2xl font-extrabold text-[#0a1f44] sm:text-3xl">
                {tx(about.valuesTitle)}
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                {tx(about.valuesSubtitle)}
              </p>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {about.values.map((val, idx) => (
                <div
                  key={`${val.title}-${idx}`}
                  className="rounded-3xl border border-sky-100 bg-white p-6 shadow-[0_12px_30px_-20px_rgba(10,31,68,0.18)] transition hover:-translate-y-1 hover:border-sky-300"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#0057d9]">
                    <ValueIcon name={val.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold text-[#0a1f44]">
                    {tx(val.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {tx(val.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Timeline */}
      <section className="bg-lab-grid border-y border-sky-100 bg-[#f6fafe] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#0057d9] uppercase shadow-xs">
              {tx(about.timelineEyebrow)}
            </span>
            <h2 className="font-display mt-3 text-2xl font-extrabold text-[#0a1f44] sm:text-4xl">
              {tx(about.timelineTitle)}
            </h2>
          </div>

          <div className="relative mt-12 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {milestones.map((m) => (
              <div
                key={m.id}
                className="relative rounded-3xl border border-sky-100 bg-white p-6 shadow-[0_12px_30px_-20px_rgba(10,31,68,0.16)]"
              >
                <span className="font-display inline-block rounded-full bg-gradient-to-r from-[#0057d9] to-[#0095ff] px-3.5 py-1 text-xs font-extrabold tracking-wider text-white">
                  {tx(m.year)}
                </span>
                <h3 className="font-display mt-3 text-lg font-extrabold text-[#0a1f44]">
                  {tx(m.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {tx(m.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Branches (US, Canada, Japan) */}
      <section id="branches" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#0057d9] uppercase">
              <Globe className="h-3.5 w-3.5" />
              {tx(about.branchesEyebrow)}
            </span>
            <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#0a1f44] sm:text-4xl">
              {tx(about.branchesTitle)}
            </h2>
            <p className="mt-4 text-sm text-slate-600 sm:text-base">
              {tx(about.branchesSubtitle)}
            </p>
          </div>

          <div className="mt-10 sm:mt-12">
            <WorldBranchesMap branches={branches} />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-3">
            {branches.map((branch) => (
              <div
                key={branch.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-[0_18px_45px_-22px_rgba(10,31,68,0.22)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sky-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={branch.imageUrl}
                    alt={`${tx(branch.city)}, ${tx(branch.country)}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f44]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#0057d9]">
                      {branch.countryCode}
                    </span>
                    <h3 className="font-display mt-1 text-2xl font-extrabold text-white">
                      {tx(branch.country)}
                    </h3>
                  </div>
                  {branch.isHq && (
                    <span className="absolute top-4 right-4 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold text-[#0a1f44] uppercase shadow">
                      {tx("Global HQ")}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold tracking-wider text-[#0095ff] uppercase">
                    {tx(branch.roleLabel)}
                  </p>
                  <p className="font-display mt-1 text-lg font-bold text-[#0a1f44]">
                    {tx(branch.city)}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {tx(branch.specialty)}
                  </p>

                  <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-xs text-slate-600">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0057d9]" />
                      <span>{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-[#0057d9]" />
                      <span dir="ltr">{branch.phone}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-[#0057d9]" />
                      <span className="break-all">{branch.email}</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-semibold text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-sky-500" />
                        {tx("Est.")} {branch.establishedYear}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="h-3.5 w-3.5 text-sky-500" />
                        {branch.facilitySize}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl border border-sky-100 bg-gradient-to-r from-[#f2f8ff] to-[#e9f7fc] p-6 sm:mt-16 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#0a1f44] sm:text-2xl">
                {tx("Want to visit a facility or partner with our team?")}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                {tx(
                  "Schedule a virtual lab tour, audit request, or executive investment briefing."
                )}
              </p>
            </div>
            <Link
              href="/contact?type=partnership"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#0057d9] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#0047b3] sm:w-auto"
            >
              {tx("Contact Our Global Desk")}
              <ArrowRight className="rtl-flip h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
