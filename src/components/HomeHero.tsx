"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  ArrowRight,
  X,
  CheckCircle2,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { HeroContent, StatItem } from "@/lib/types";
import { CertifiedBadge } from "./CertifiedBadge";
import { InstallAppButton } from "./InstallAppButton";
import { useLanguage } from "./LanguageProvider";

interface HomeHeroProps {
  hero: HeroContent;
  stats: StatItem[];
  certTitle: string;
  certSubtitle: string;
  certCode: string;
}

export function HomeHero({
  hero,
  stats,
  certTitle,
  certSubtitle,
  certCode,
}: HomeHeroProps) {
  const { tx } = useLanguage();
  const [filmOpen, setFilmOpen] = useState(false);
  const [loadPreviewVideo, setLoadPreviewVideo] = useState(false);
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const [previewMuted, setPreviewMuted] = useState(true);
  const previewRef = useRef<HTMLVideoElement | null>(null);

  // Defer streaming the hero preview video until after initial paint so phones
  // on slow mobile data render the page immediately. Skip auto-loading when the
  // user has Data Saver on or is on a very slow (2G/slow-2G) connection.
  useEffect(() => {
    type NetInfo = { saveData?: boolean; effectiveType?: string };
    const conn = (navigator as Navigator & { connection?: NetInfo }).connection;
    const isSlow =
      Boolean(conn?.saveData) ||
      conn?.effectiveType === "slow-2g" ||
      conn?.effectiveType === "2g";
    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    if (isSlow || prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      setLoadPreviewVideo(true);
      setPreviewPlaying(true);
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  const togglePreview = () => {
    if (!loadPreviewVideo) {
      setLoadPreviewVideo(true);
      setPreviewPlaying(true);
      return;
    }
    const el = previewRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPreviewPlaying(true);
    } else {
      el.pause();
      setPreviewPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = previewRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setPreviewMuted(el.muted);
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-sky-100 bg-white">
        {/* Full-bleed bright ambient background (single lightweight image so phones don't decode two simultaneous 1080p videos) */}
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hero.posterUrl || "/images/hero-poster.jpg"}
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="hero-bright-scrim absolute inset-0" />
          <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-cyan-200/35 blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-sky-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0057d9] shadow-xs backdrop-blur-sm sm:px-4">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#00b8d9]" />
                <span className="truncate">{tx(hero.eyebrow)}</span>
              </div>

              <h1 className="font-display mt-5 text-3xl leading-[1.08] font-extrabold tracking-tight text-[#0a1f44] sm:mt-6 sm:text-5xl xl:text-[3.5rem]">
                {tx(hero.headlinePrefix)}{" "}
                <span className="bg-gradient-to-r from-[#0057d9] via-[#0082f3] to-[#00b8d9] bg-clip-text text-transparent">
                  {tx(hero.headlineHighlight)}
                </span>{" "}
                {tx(hero.headlineSuffix)}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:mt-6 sm:text-lg">
                {tx(hero.subheadline)}
              </p>

              {/* Dual CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <Link
                  href={hero.primaryCtaHref || "#catalog"}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0057d9] to-[#0095ff] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(0,87,217,0.6)] transition hover:-translate-y-px hover:brightness-110"
                >
                  <span>{tx(hero.primaryCtaLabel)}</span>
                  <ArrowRight className="rtl-flip h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => setFilmOpen(true)}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-sky-200 bg-white/95 px-6 py-3.5 text-sm font-bold text-[#0a1f44] shadow-sm backdrop-blur-sm transition hover:border-[#0057d9]/40 hover:bg-sky-50/80"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0057d9]/10 text-[#0057d9] transition group-hover:bg-[#0057d9] group-hover:text-white">
                    <Play className="ms-0.5 h-3.5 w-3.5 fill-current" />
                  </span>
                  <span>{tx(hero.secondaryCtaLabel)}</span>
                </button>
              </div>

              {/* Compact Trust Pill + Download App */}
              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                <CertifiedBadge
                  variant="pill"
                  title={certTitle}
                  subtitle={certSubtitle}
                  code={certCode}
                />
                <InstallAppButton variant="hero" />
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  {tx("COA & SDS supplied with every batch")}
                </span>
              </div>
            </div>

            {/* Right Framed Live Video Showcase */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-2xl">
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#0057d9]/20 via-cyan-300/25 to-amber-200/20 blur-xl" />

                <div className="relative overflow-hidden rounded-[1.5rem] border-4 border-white bg-white shadow-[0_30px_70px_-20px_rgba(10,31,68,0.28)] sm:rounded-[1.75rem]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sky-50">
                    <video
                      ref={previewRef}
                      src={loadPreviewVideo ? hero.videoUrl : undefined}
                      autoPlay={loadPreviewVideo}
                      loop
                      muted
                      playsInline
                      preload={loadPreviewVideo ? "metadata" : "none"}
                      poster={hero.posterUrl || "/images/hero-poster.jpg"}
                      onPlay={() => setPreviewPlaying(true)}
                      onPause={() => setPreviewPlaying(false)}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-[#0a1f44]/45 to-transparent px-3 py-2.5 sm:px-4 sm:py-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#0a1f44] backdrop-blur-md sm:px-3 sm:text-[11px]">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                        {tx("Live Lab & Production Reel")}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={toggleMute}
                          aria-label={previewMuted ? tx("Unmute preview") : tx("Mute preview")}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#0a1f44] backdrop-blur-md transition hover:bg-white"
                        >
                          {previewMuted ? (
                            <VolumeX className="h-3.5 w-3.5" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={togglePreview}
                          aria-label={previewPlaying ? tx("Pause preview") : tx("Play preview")}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#0a1f44] backdrop-blur-md transition hover:bg-white"
                        >
                          {previewPlaying ? (
                            <Pause className="h-3.5 w-3.5" />
                          ) : (
                            <Play className="ms-0.5 h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#0a1f44]/75 via-[#0a1f44]/25 to-transparent p-3.5 sm:px-5 sm:pt-5 sm:pb-9">
                      <div className="min-w-0 text-white">
                        <p className="text-[10px] font-semibold tracking-wider text-sky-200 uppercase sm:text-[11px]">
                          {tx("Company Overview Film")}
                        </p>
                        <p className="font-display line-clamp-2 text-xs font-bold sm:text-base">
                          {tx(hero.companyFilmTitle)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFilmOpen(true)}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0057d9] shadow-lg transition hover:scale-105 sm:h-11 sm:w-11"
                        aria-label={tx("Open full company film")}
                      >
                        <Play className="ms-0.5 h-4 w-4 fill-current" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Docked Floating Trust Cards */}
                <div className="relative z-20 mt-4 grid grid-cols-1 gap-3 sm:-mt-5 sm:grid-cols-2 sm:px-3">
                  <div className="flex items-center gap-3 rounded-2xl border border-sky-100 bg-white/96 px-4 py-3 shadow-[0_16px_40px_-14px_rgba(10,31,68,0.22)] backdrop-blur-md">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0057d9] to-[#00b8d9] text-white">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display truncate text-sm font-extrabold text-[#0a1f44]">
                        {tx(hero.floatingCardTitle)}
                      </p>
                      <p className="line-clamp-2 text-[11px] leading-snug text-slate-500">
                        {tx(hero.floatingCardSubtitle)}
                      </p>
                    </div>
                  </div>

                  <CertifiedBadge
                    variant="sticker"
                    title={certTitle}
                    subtitle={certSubtitle}
                    code={certCode}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Integrated KPI Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 rounded-3xl border border-sky-100 bg-white/92 p-4 shadow-[0_20px_50px_-24px_rgba(10,31,68,0.18)] backdrop-blur-md sm:mt-16 sm:p-6 lg:grid-cols-4 lg:divide-x lg:divide-sky-100">
            {stats.map((stat, idx) => (
              <div
                key={`${stat.label}-${idx}`}
                className="flex flex-col items-start px-2 sm:items-center sm:text-center lg:px-6"
              >
                <span className="font-display bg-gradient-to-r from-[#0057d9] to-[#00a6d6] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">
                  {tx(stat.label)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Company Film Modal */}
      {filmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a1f44]/80 p-3 backdrop-blur-md sm:p-4"
          onClick={() => setFilmOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={tx("Company Overview Film")}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/20 bg-[#0a1f44] shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white sm:px-5 sm:py-3.5">
              <p className="font-display truncate text-sm font-bold sm:text-base">
                {tx(hero.companyFilmTitle)}
              </p>
              <button
                type="button"
                onClick={() => setFilmOpen(false)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                aria-label={tx("Close")}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <video
                src={hero.companyFilmUrl || hero.videoUrl}
                poster={hero.posterUrl}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
