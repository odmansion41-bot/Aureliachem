"use client";

import { useState } from "react";
import { Save, Loader2, Plus, Trash2, ShieldCheck, Inbox, ArrowRight } from "lucide-react";
import { MediaUploadField } from "./MediaUploadField";
import {
  type AdminSettingsDTO,
  inputCls,
  labelCls,
  btnPrimaryCls,
  btnSecondaryCls,
} from "./admin-types";
import { CertifiedBadge } from "@/components/CertifiedBadge";
import { adminFetch, setStoredAdminToken } from "@/lib/admin-client";

interface SettingsTabProps {
  settings: AdminSettingsDTO;
  onSave: (patch: Partial<AdminSettingsDTO>) => Promise<void>;
  saving: boolean;
}

export function BrandSettingsTab({ settings, onSave, saving }: SettingsTabProps) {
  const [form, setForm] = useState({
    companyName: settings.companyName,
    tagline: settings.tagline,
    logoUrl: settings.logoUrl,
    foundedYear: settings.foundedYear,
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
  });

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
          Company Identity &amp; Site Logo
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Updates appear immediately in the navigation bar, browser title, and footer across every page.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Company / Website Name</label>
            <input
              className={inputCls}
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Tagline</label>
            <input
              className={inputCls}
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <MediaUploadField
              label="Site Logo (PNG, SVG, JPG, WEBP)"
              value={form.logoUrl}
              onChange={(url) => setForm({ ...form, logoUrl: url })}
              helperText="Upload a square or transparent logo mark, or paste an image URL."
            />
          </div>
          <div>
            <label className={labelCls}>Year Founded (auto-calculates Years in Existence)</label>
            <input
              type="number"
              className={inputCls}
              value={form.foundedYear}
              onChange={(e) =>
                setForm({ ...form, foundedYear: Number(e.target.value) || 1998 })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Primary Phone</label>
            <input
              className={inputCls}
              value={form.primaryPhone}
              onChange={(e) => setForm({ ...form, primaryPhone: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Enquiries Email</label>
            <input
              type="email"
              className={inputCls}
              value={form.primaryEmail}
              onChange={(e) => setForm({ ...form, primaryEmail: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Partnerships Email</label>
            <input
              type="email"
              className={inputCls}
              value={form.partnershipsEmail}
              onChange={(e) =>
                setForm({ ...form, partnershipsEmail: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Investor Relations Email</label>
            <input
              type="email"
              className={inputCls}
              value={form.investorsEmail}
              onChange={(e) =>
                setForm({ ...form, investorsEmail: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Copyright Text (after year)</label>
            <input
              className={inputCls}
              value={form.copyrightText}
              onChange={(e) =>
                setForm({ ...form, copyrightText: e.target.value })
              }
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Global HQ Address</label>
            <input
              className={inputCls}
              value={form.hqAddress}
              onChange={(e) => setForm({ ...form, hqAddress: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Footer About Summary</label>
            <textarea
              rows={3}
              className={inputCls}
              value={form.footerAbout}
              onChange={(e) => setForm({ ...form, footerAbout: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Certification Badge Editor */}
      <div className="rounded-3xl border border-amber-200/80 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
              Global Merchant Certification Badge
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Customize the official sticker &amp; rosette seal displayed across the site.
            </p>
          </div>
          <CertifiedBadge
            variant="sticker"
            title={form.certBadgeTitle}
            subtitle={form.certBadgeSubtitle}
            code={form.certBadgeCode}
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Badge Title</label>
            <input
              className={inputCls}
              value={form.certBadgeTitle}
              onChange={(e) =>
                setForm({ ...form, certBadgeTitle: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Badge Subtitle</label>
            <input
              className={inputCls}
              value={form.certBadgeSubtitle}
              onChange={(e) =>
                setForm({ ...form, certBadgeSubtitle: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Certificate / Registry ID</label>
            <input
              className={inputCls}
              value={form.certBadgeCode}
              onChange={(e) =>
                setForm({ ...form, certBadgeCode: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Standards Summary</label>
            <input
              className={inputCls}
              value={form.certBadgeStandards}
              onChange={(e) =>
                setForm({ ...form, certBadgeStandards: e.target.value })
              }
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Issuing / Accrediting Body</label>
            <input
              className={inputCls}
              value={form.certBadgeIssuer}
              onChange={(e) =>
                setForm({ ...form, certBadgeIssuer: e.target.value })
              }
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={saving}
          onClick={() => onSave(form)}
          className={btnPrimaryCls}
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Brand &amp; Badge Settings
        </button>
      </div>
    </div>
  );
}

export function HomepageSettingsTab({ settings, onSave, saving }: SettingsTabProps) {
  const [hero, setHero] = useState(settings.heroJson);
  const [home, setHome] = useState(settings.homeJson);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
          Hero Section &amp; Video Display
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelCls}>Eyebrow Badge Text</label>
            <input
              className={inputCls}
              value={hero.eyebrow}
              onChange={(e) => setHero({ ...hero, eyebrow: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Headline Prefix</label>
            <input
              className={inputCls}
              value={hero.headlinePrefix}
              onChange={(e) =>
                setHero({ ...hero, headlinePrefix: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Headline Highlight (Gradient)</label>
            <input
              className={inputCls}
              value={hero.headlineHighlight}
              onChange={(e) =>
                setHero({ ...hero, headlineHighlight: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Headline Suffix</label>
            <input
              className={inputCls}
              value={hero.headlineSuffix}
              onChange={(e) =>
                setHero({ ...hero, headlineSuffix: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Primary CTA Label</label>
            <input
              className={inputCls}
              value={hero.primaryCtaLabel}
              onChange={(e) =>
                setHero({ ...hero, primaryCtaLabel: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Primary CTA Link</label>
            <input
              className={inputCls}
              value={hero.primaryCtaHref}
              onChange={(e) =>
                setHero({ ...hero, primaryCtaHref: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Secondary Video Button Label</label>
            <input
              className={inputCls}
              value={hero.secondaryCtaLabel}
              onChange={(e) =>
                setHero({ ...hero, secondaryCtaLabel: e.target.value })
              }
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Hero Subheadline</label>
            <textarea
              rows={3}
              className={inputCls}
              value={hero.subheadline}
              onChange={(e) => setHero({ ...hero, subheadline: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <MediaUploadField
              label="Hero Background & Showcase Video (MP4)"
              kind="video"
              accept="video/mp4,video/webm"
              value={hero.videoUrl}
              onChange={(url) => setHero({ ...hero, videoUrl: url })}
            />
          </div>
          <div className="sm:col-span-2">
            <MediaUploadField
              label="Hero Poster Image (shown before video loads)"
              value={hero.posterUrl}
              onChange={(url) => setHero({ ...hero, posterUrl: url })}
            />
          </div>
          <div className="sm:col-span-2">
            <MediaUploadField
              label="Full Company Film Video URL (opens in modal)"
              kind="video"
              accept="video/mp4,video/webm"
              value={hero.companyFilmUrl}
              onChange={(url) => setHero({ ...hero, companyFilmUrl: url })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Company Film Caption / Title</label>
            <input
              className={inputCls}
              value={hero.companyFilmTitle}
              onChange={(e) =>
                setHero({ ...hero, companyFilmTitle: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Floating Stat Card Title</label>
            <input
              className={inputCls}
              value={hero.floatingCardTitle}
              onChange={(e) =>
                setHero({ ...hero, floatingCardTitle: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Floating Stat Card Subtitle</label>
            <input
              className={inputCls}
              value={hero.floatingCardSubtitle}
              onChange={(e) =>
                setHero({ ...hero, floatingCardSubtitle: e.target.value })
              }
            />
          </div>
        </div>
      </div>

      {/* KPI Stats & Trust Badges */}
      <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
          Hero KPI Strip &amp; Trust Ribbon
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {home.stats.map((stat, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50 p-3 space-y-2">
              <input
                className={inputCls}
                placeholder="Value (e.g. 28+)"
                value={stat.value}
                onChange={(e) => {
                  const next = [...home.stats];
                  next[idx] = { ...next[idx], value: e.target.value };
                  setHome({ ...home, stats: next });
                }}
              />
              <input
                className={inputCls}
                placeholder="Label"
                value={stat.label}
                onChange={(e) => {
                  const next = [...home.stats];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setHome({ ...home, stats: next });
                }}
              />
            </div>
          ))}
        </div>
        <div className="mt-5">
          <label className={labelCls}>Trust Ribbon Badges (comma-separated)</label>
          <input
            className={inputCls}
            value={home.trustBadges.join(", ")}
            onChange={(e) =>
              setHome({
                ...home,
                trustBadges: e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
          />
        </div>
      </div>

      {/* Section Headings & CTA */}
      <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
          Homepage Section Copy &amp; CTA Banner
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Categories Section Title</label>
            <input
              className={inputCls}
              value={home.categoriesTitle}
              onChange={(e) => setHome({ ...home, categoriesTitle: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Catalog Section Title</label>
            <input
              className={inputCls}
              value={home.productsTitle}
              onChange={(e) => setHome({ ...home, productsTitle: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Categories Subtitle</label>
            <input
              className={inputCls}
              value={home.categoriesSubtitle}
              onChange={(e) =>
                setHome({ ...home, categoriesSubtitle: e.target.value })
              }
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Catalog Subtitle</label>
            <input
              className={inputCls}
              value={home.productsSubtitle}
              onChange={(e) =>
                setHome({ ...home, productsSubtitle: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Videos Section Title</label>
            <input
              className={inputCls}
              value={home.videosTitle}
              onChange={(e) => setHome({ ...home, videosTitle: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Global Section Title</label>
            <input
              className={inputCls}
              value={home.globalTitle}
              onChange={(e) => setHome({ ...home, globalTitle: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Certification Spotlight Title</label>
            <input
              className={inputCls}
              value={home.certTitle}
              onChange={(e) => setHome({ ...home, certTitle: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Certification Spotlight Description</label>
            <textarea
              rows={3}
              className={inputCls}
              value={home.certDescription}
              onChange={(e) =>
                setHome({ ...home, certDescription: e.target.value })
              }
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>
              Certification Highlights (one per line)
            </label>
            <textarea
              rows={4}
              className={inputCls}
              value={home.certHighlights.join("\n")}
              onChange={(e) =>
                setHome({
                  ...home,
                  certHighlights: e.target.value
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Bottom CTA Title</label>
            <input
              className={inputCls}
              value={home.ctaTitle}
              onChange={(e) => setHome({ ...home, ctaTitle: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Bottom CTA Primary Button</label>
            <input
              className={inputCls}
              value={home.ctaPrimaryLabel}
              onChange={(e) =>
                setHome({ ...home, ctaPrimaryLabel: e.target.value })
              }
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Bottom CTA Subtitle</label>
            <input
              className={inputCls}
              value={home.ctaSubtitle}
              onChange={(e) => setHome({ ...home, ctaSubtitle: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={saving}
          onClick={() => onSave({ heroJson: hero, homeJson: home })}
          className={btnPrimaryCls}
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Homepage Content
        </button>
      </div>
    </div>
  );
}

export function AboutSettingsTab({ settings, onSave, saving }: SettingsTabProps) {
  const [about, setAbout] = useState(settings.aboutJson);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
          About Us Page Content
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Hero Eyebrow</label>
            <input
              className={inputCls}
              value={about.heroEyebrow}
              onChange={(e) => setAbout({ ...about, heroEyebrow: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Hero Title</label>
            <input
              className={inputCls}
              value={about.heroTitle}
              onChange={(e) => setAbout({ ...about, heroTitle: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Hero Subtitle</label>
            <textarea
              rows={2}
              className={inputCls}
              value={about.heroSubtitle}
              onChange={(e) => setAbout({ ...about, heroSubtitle: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <MediaUploadField
              label="About Hero Facility Image"
              value={about.heroImageUrl}
              onChange={(url) => setAbout({ ...about, heroImageUrl: url })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Story Title</label>
            <input
              className={inputCls}
              value={about.storyTitle}
              onChange={(e) => setAbout({ ...about, storyTitle: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>
              Story Paragraphs (separate paragraphs with a blank line)
            </label>
            <textarea
              rows={8}
              className={inputCls}
              value={about.storyParagraphs.join("\n\n")}
              onChange={(e) =>
                setAbout({
                  ...about,
                  storyParagraphs: e.target.value
                    .split(/\n\s*\n/)
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Mission Statement</label>
            <textarea
              rows={3}
              className={inputCls}
              value={about.missionText}
              onChange={(e) => setAbout({ ...about, missionText: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Vision Statement</label>
            <textarea
              rows={3}
              className={inputCls}
              value={about.visionText}
              onChange={(e) => setAbout({ ...about, visionText: e.target.value })}
            />
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-8 border-t border-slate-100 pt-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-extrabold text-[#0a1f44]">
              Core Values
            </h3>
            <button
              type="button"
              onClick={() =>
                setAbout({
                  ...about,
                  values: [
                    ...about.values,
                    { title: "New Value", description: "Description...", icon: "ShieldCheck" },
                  ],
                })
              }
              className={btnSecondaryCls}
            >
              <Plus className="h-3.5 w-3.5" /> Add Value
            </button>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {about.values.map((val, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <input
                    className={inputCls}
                    value={val.title}
                    onChange={(e) => {
                      const next = [...about.values];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setAbout({ ...about, values: next });
                    }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setAbout({
                        ...about,
                        values: about.values.filter((_, i) => i !== idx),
                      })
                    }
                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    aria-label="Remove value"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={val.description}
                  onChange={(e) => {
                    const next = [...about.values];
                    next[idx] = { ...next[idx], description: e.target.value };
                    setAbout({ ...about, values: next });
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* About Stats */}
        <div className="mt-8 border-t border-slate-100 pt-6">
          <h3 className="font-display text-base font-extrabold text-[#0a1f44]">
            About Page Stats
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {about.stats.map((s, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50 p-3 space-y-2">
                <input
                  className={inputCls}
                  value={s.value}
                  onChange={(e) => {
                    const next = [...about.stats];
                    next[idx] = { ...next[idx], value: e.target.value };
                    setAbout({ ...about, stats: next });
                  }}
                />
                <input
                  className={inputCls}
                  value={s.label}
                  onChange={(e) => {
                    const next = [...about.stats];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setAbout({ ...about, stats: next });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={saving}
          onClick={() => onSave({ aboutJson: about })}
          className={btnPrimaryCls}
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save About Page
        </button>
      </div>
    </div>
  );
}

export function ContactSettingsTab({
  settings,
  onSave,
  saving,
  onOpenInbox,
  totalMessages = 0,
  unreadMessages = 0,
}: SettingsTabProps & {
  onOpenInbox?: () => void;
  totalMessages?: number;
  unreadMessages?: number;
}) {
  const [contact, setContact] = useState(settings.contactJson);

  return (
    <div className="space-y-6">
      {onOpenInbox && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-sky-200 bg-gradient-to-r from-sky-50 via-white to-indigo-50/60 p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0057d9] text-white shadow-sm">
              <Inbox className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-extrabold text-[#0a1f44] sm:text-base">
                Looking for received Contact Us messages?
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                This tab edits the text shown on your Contact page. To read submitted{" "}
                <strong>Enquiries, Partnerships &amp; Investments</strong> ({totalMessages} total
                {unreadMessages > 0 ? `, ${unreadMessages} new` : ""}), open the Messages Inbox.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenInbox}
            className={`${btnPrimaryCls} shrink-0`}
          >
            Open Messages Inbox
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
          Contact Page &amp; Inquiry Tracks
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Hero Eyebrow</label>
            <input
              className={inputCls}
              value={contact.heroEyebrow}
              onChange={(e) =>
                setContact({ ...contact, heroEyebrow: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Hero Title</label>
            <input
              className={inputCls}
              value={contact.heroTitle}
              onChange={(e) =>
                setContact({ ...contact, heroTitle: e.target.value })
              }
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Hero Subtitle</label>
            <textarea
              rows={2}
              className={inputCls}
              value={contact.heroSubtitle}
              onChange={(e) =>
                setContact({ ...contact, heroSubtitle: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Office Hours</label>
            <input
              className={inputCls}
              value={contact.officeHours}
              onChange={(e) =>
                setContact({ ...contact, officeHours: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Response Note</label>
            <input
              className={inputCls}
              value={contact.responseNote}
              onChange={(e) =>
                setContact({ ...contact, responseNote: e.target.value })
              }
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {contact.tracks.map((track, idx) => (
            <div key={track.key} className="rounded-2xl border border-sky-100 bg-sky-50/40 p-4 space-y-2.5">
              <span className="inline-block rounded-full bg-[#0057d9] px-2.5 py-0.5 text-[10px] font-bold text-white uppercase">
                {track.key}
              </span>
              <div>
                <label className={labelCls}>Track Title</label>
                <input
                  className={inputCls}
                  value={track.title}
                  onChange={(e) => {
                    const next = [...contact.tracks];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setContact({ ...contact, tracks: next });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>Description</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  value={track.description}
                  onChange={(e) => {
                    const next = [...contact.tracks];
                    next[idx] = { ...next[idx], description: e.target.value };
                    setContact({ ...contact, tracks: next });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>Email</label>
                <input
                  className={inputCls}
                  value={track.email}
                  onChange={(e) => {
                    const next = [...contact.tracks];
                    next[idx] = { ...next[idx], email: e.target.value };
                    setContact({ ...contact, tracks: next });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>SLA Label</label>
                <input
                  className={inputCls}
                  value={track.sla}
                  onChange={(e) => {
                    const next = [...contact.tracks];
                    next[idx] = { ...next[idx], sla: e.target.value };
                    setContact({ ...contact, tracks: next });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={saving}
          onClick={() => onSave({ contactJson: contact })}
          className={btnPrimaryCls}
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Contact Page
        </button>
      </div>
    </div>
  );
}

export function SecurityTab({
  currentUsername,
  onNotify,
}: {
  currentUsername: string;
  onNotify: (msg: string, type?: "ok" | "err") => void;
}) {
  const [newUsername, setNewUsername] = useState(currentUsername);
  const [displayName, setDisplayName] = useState("Site Administrator");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await adminFetch("/api/admin/account", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newUsername,
          displayName,
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        onNotify(data?.error || "Failed to update account", "err");
        return;
      }
      if (data?.token) {
        setStoredAdminToken(data.token);
      }
      setCurrentPassword("");
      setNewPassword("");
      onNotify("Admin credentials updated successfully.");
    } catch {
      onNotify("Network error", "err");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl rounded-3xl border border-sky-100 bg-white p-6 shadow-xs sm:p-8">
      <div className="flex items-center gap-2.5">
        <ShieldCheck className="h-5 w-5 text-[#0057d9]" />
        <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
          Admin Account &amp; Password
        </h2>
      </div>
      <p className="mt-1 text-xs text-slate-500">
        Update your administrator username or password. Leave &ldquo;New Password&rdquo; blank to keep your existing password.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label className={labelCls}>Username</label>
          <input
            className={inputCls}
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Display Name</label>
          <input
            className={inputCls}
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Current Password *</label>
          <input
            type="password"
            className={inputCls}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>New Password (optional, min 6 chars)</label>
          <input
            type="password"
            className={inputCls}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
        <button
          type="button"
          disabled={saving || !currentPassword}
          onClick={handleSave}
          className={btnPrimaryCls}
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Update Credentials
        </button>
      </div>
    </div>
  );
}
