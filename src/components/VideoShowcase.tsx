"use client";

import { useState } from "react";
import { Play, Clock, Film } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "./LanguageProvider";

export interface ShowcaseVideo {
  id: number;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  duration: string;
  featured: boolean;
}

interface VideoShowcaseProps {
  videos: ShowcaseVideo[];
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function VideoShowcase({
  videos,
  eyebrow,
  title,
  subtitle,
}: VideoShowcaseProps) {
  const { tx } = useLanguage();
  const initial = videos.find((v) => v.featured) ?? videos[0];
  const [activeId, setActiveId] = useState<number | null>(initial?.id ?? null);

  if (videos.length === 0) return null;

  const active = videos.find((v) => v.id === activeId) ?? videos[0];

  return (
    <section id="videos" className="relative bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#0057d9] uppercase">
            <Film className="h-3.5 w-3.5" />
            {tx(eyebrow)}
          </span>
          <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#0a1f44] sm:text-4xl">
            {tx(title)}
          </h2>
          <p className="mt-4 text-sm text-slate-600 sm:text-base">{tx(subtitle)}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-12">
          {/* Main Active Player */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-sky-100 bg-[#0a1f44] shadow-[0_24px_60px_-22px_rgba(10,31,68,0.32)]">
              <div className="relative aspect-video w-full bg-black">
                <video
                  key={active.id}
                  src={active.videoUrl}
                  poster={active.posterUrl}
                  controls
                  playsInline
                  preload="none"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-[#0057d9]">
                    {tx(active.category)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {active.duration}
                  </span>
                </div>
                <h3 className="font-display mt-2.5 text-lg font-extrabold text-[#0a1f44] sm:text-2xl">
                  {tx(active.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {tx(active.description)}
                </p>
              </div>
            </div>
          </div>

          {/* Playlist */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            <p className="px-1 text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">
              {tx("Production Reel")} ({videos.length} {tx("Videos")})
            </p>
            <div className="scroll-touch flex max-h-[540px] flex-col gap-3 overflow-y-auto pe-1">
              {videos.map((video) => {
                const isActive = video.id === active.id;
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveId(video.id)}
                    className={cn(
                      "group flex items-center gap-3.5 rounded-2xl border p-2.5 text-start transition",
                      isActive
                        ? "border-[#0057d9] bg-sky-50/80 shadow-sm"
                        : "border-sky-100 bg-white hover:border-sky-300 hover:bg-sky-50/40"
                    )}
                  >
                    <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-sky-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={video.posterUrl}
                        alt={tx(video.title)}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#0a1f44]/25">
                        <span
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-full shadow-md transition",
                            isActive
                              ? "bg-[#0057d9] text-white"
                              : "bg-white/90 text-[#0057d9]"
                          )}
                        >
                          <Play className="ms-0.5 h-3.5 w-3.5 fill-current" />
                        </span>
                      </div>
                      <span className="absolute right-1.5 bottom-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        {video.duration}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-bold tracking-wider text-[#0095ff] uppercase">
                        {tx(video.category)}
                      </span>
                      <p className="font-display mt-0.5 line-clamp-2 text-sm leading-snug font-bold text-[#0a1f44]">
                        {tx(video.title)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
