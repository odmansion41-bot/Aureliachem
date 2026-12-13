"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface MapBranch {
  id: number;
  country: string;
  countryCode: string;
  city: string;
  roleLabel: string;
  mapX: number;
  mapY: number;
  isHq: boolean;
}

export function WorldBranchesMap({ branches }: { branches: MapBranch[] }) {
  const { tx } = useLanguage();
  const [hovered, setHovered] = useState<number | null>(
    branches.find((b) => b.isHq)?.id ?? branches[0]?.id ?? null
  );

  const active = branches.find((b) => b.id === hovered) ?? branches[0];
  const hq = branches.find((b) => b.isHq) ?? branches[0];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-sky-100 bg-gradient-to-br from-[#f0f7ff] via-white to-[#e8f6fb] p-3 shadow-[0_20px_50px_-25px_rgba(10,31,68,0.18)] sm:p-8">
      <div className="relative aspect-[2/1] w-full" dir="ltr">
        <svg
          viewBox="0 0 1000 500"
          className="h-full w-full"
          role="img"
          aria-label={tx("Global branch locations map")}
        >
          <defs>
            <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#cfe3f8" />
              <stop offset="100%" stopColor="#b8d8f5" />
            </linearGradient>
            <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0057d9" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#00b8d9" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0057d9" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {[100, 200, 300, 400].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="1000"
              y2={y}
              stroke="#dbeafe"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          ))}
          {[200, 400, 600, 800].map((x) => (
            <line
              key={x}
              x1={x}
              y1="0"
              x2={x}
              y2="500"
              stroke="#dbeafe"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          ))}

          <path
            d="M70,120 L130,80 L220,70 L300,90 L330,130 L305,175 L270,210 L250,245 L215,245 L185,220 L145,210 L110,175 Z"
            fill="url(#landGrad)"
          />
          <path d="M350,55 L410,45 L430,80 L385,105 L350,85 Z" fill="url(#landGrad)" />
          <path
            d="M250,270 L310,275 L345,320 L330,385 L290,445 L265,435 L255,375 L235,325 Z"
            fill="url(#landGrad)"
          />
          <path
            d="M455,105 L535,90 L575,115 L560,155 L515,170 L465,165 L445,135 Z"
            fill="url(#landGrad)"
          />
          <path
            d="M460,190 L545,190 L590,235 L580,315 L540,385 L500,380 L470,315 L445,250 Z"
            fill="url(#landGrad)"
          />
          <path
            d="M575,100 L720,80 L845,105 L880,155 L825,205 L780,245 L700,255 L645,225 L595,205 L565,160 Z"
            fill="url(#landGrad)"
          />
          <path
            d="M845,170 L862,178 L855,210 L838,218 L835,195 Z"
            fill="#93c5fd"
          />
          <path
            d="M765,335 L850,330 L880,375 L845,415 L775,405 L755,365 Z"
            fill="url(#landGrad)"
          />

          {hq &&
            branches
              .filter((b) => b.id !== hq.id)
              .map((b) => {
                const x1 = hq.mapX * 10;
                const y1 = hq.mapY * 5;
                const x2 = b.mapX * 10;
                const y2 = b.mapY * 5;
                const cx = (x1 + x2) / 2;
                const cy = Math.min(y1, y2) - 70;
                return (
                  <path
                    key={`arc-${b.id}`}
                    d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                    fill="none"
                    stroke="url(#arcGrad)"
                    strokeWidth="2.5"
                    strokeDasharray="6 5"
                  />
                );
              })}
        </svg>

        {branches.map((branch) => {
          const isActive = active?.id === branch.id;
          return (
            <button
              key={branch.id}
              type="button"
              onMouseEnter={() => setHovered(branch.id)}
              onFocus={() => setHovered(branch.id)}
              onClick={() => setHovered(branch.id)}
              style={{ left: `${branch.mapX}%`, top: `${branch.mapY}%` }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
              aria-label={`${tx(branch.country)} — ${tx(branch.city)}`}
            >
              <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[#0095ff]/60" />
              <span
                className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white shadow-lg transition-transform sm:h-7 sm:w-7 ${
                  branch.isHq
                    ? "bg-amber-500"
                    : isActive
                      ? "scale-110 bg-[#0057d9]"
                      : "bg-[#0095ff]"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
              <span
                className={`absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-bold shadow-sm transition sm:px-2.5 sm:text-xs ${
                  isActive
                    ? "bg-[#0a1f44] text-white"
                    : "bg-white/95 text-[#0a1f44]"
                }`}
              >
                {tx(branch.country)}
              </span>
            </button>
          );
        })}
      </div>

      {active && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-100 bg-white/90 px-4 py-3 shadow-xs sm:px-5 sm:py-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0057d9]">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-sm font-extrabold text-[#0a1f44]">
                {tx(active.city)}, {tx(active.country)}{" "}
                {active.isHq && (
                  <span className="ms-1 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 uppercase">
                    {tx("Global HQ")}
                  </span>
                )}
              </p>
              <p className="text-xs text-slate-600">{tx(active.roleLabel)}</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {tx("Active Export & Operations Hub")}
          </span>
        </div>
      )}
    </div>
  );
}
