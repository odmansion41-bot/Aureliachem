"use client";

import { useId } from "react";
import { ShieldCheck, Globe, Award, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "./LanguageProvider";

interface CertifiedBadgeProps {
  title?: string;
  subtitle?: string;
  code?: string;
  standards?: string;
  issuer?: string;
  variant?: "seal" | "pill" | "sticker";
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function CertifiedBadge({
  title = "Certified Global Merchant",
  subtitle = "Verified International Operations",
  code = "GMO-INT-1998-8492",
  standards = "ISO 9001:2015 • ISO 22716 GMP • REACH • TSCA",
  issuer = "International Chemical Trade & Merchant Accreditation Board",
  variant = "seal",
  className,
  size = "md",
}: CertifiedBadgeProps) {
  const { tx } = useLanguage();
  const uid = useId().replace(/:/g, "");
  const gradId = `goldRing-${uid}`;
  const pathId = `sealCirclePath-${uid}`;

  if (variant === "pill") {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-gradient-to-r from-amber-50 via-white to-sky-50 px-3.5 py-1.5 shadow-sm",
          className
        )}
        title={`${tx(title)} — ${code}`}
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-xs">
          <ShieldCheck className="h-3.5 w-3.5" />
        </span>
        <span className="text-xs font-semibold tracking-tight text-[#0a1f44]">
          {tx(title)}
        </span>
        <span className="hidden h-3 w-px bg-slate-300 sm:inline-block" />
        <span className="hidden text-[11px] font-medium text-emerald-700 sm:inline-block">
          {tx("Verified")}
        </span>
      </div>
    );
  }

  if (variant === "sticker") {
    return (
      <div
        className={cn(
          "group relative inline-flex items-center gap-3.5 rounded-2xl border-2 border-amber-300/90 bg-gradient-to-br from-white via-amber-50/50 to-sky-50/70 px-4 py-3 shadow-[0_10px_30px_-10px_rgba(201,151,28,0.35)]",
          className
        )}
      >
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 p-[2px] shadow-md">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0a1f44] text-amber-300">
            <Globe className="h-5 w-5" />
          </div>
          <span className="absolute -right-0.5 -bottom-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white">
            <CheckCircle2 className="h-3 w-3" />
          </span>
        </div>
        <div className="min-w-0 text-start">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold tracking-[0.14em] text-amber-700 uppercase">
              {tx("Accredited Seal")}
            </span>
            <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-emerald-700 uppercase">
              {tx("Active")}
            </span>
          </div>
          <p className="font-display text-sm leading-tight font-bold text-[#0a1f44]">
            {tx(title)}
          </p>
          <p className="text-[11px] leading-tight text-slate-600">{tx(subtitle)}</p>
          <p className="mt-0.5 font-mono text-[10px] font-semibold text-[#0057d9]">
            ID: {code}
          </p>
        </div>
      </div>
    );
  }

  // Ornate circular rosette seal
  const dim =
    size === "sm"
      ? "h-36 w-36"
      : size === "lg"
        ? "h-56 w-56 sm:h-64 sm:w-64"
        : "h-48 w-48";

  return (
    <div
      className={cn(
        "relative inline-flex flex-col items-center justify-center select-none",
        className
      )}
      aria-label={`${tx(title)} — ${tx(subtitle)} — ${code}`}
    >
      <div className={cn("relative flex items-center justify-center", dim)}>
        <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-amber-300/40 via-sky-300/30 to-emerald-300/30 blur-xl" />

        <svg
          viewBox="0 0 220 220"
          className="animate-slow-spin absolute inset-0 h-full w-full drop-shadow-[0_12px_28px_rgba(10,31,68,0.18)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="35%" stopColor="#FDE68A" />
              <stop offset="65%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <path
              id={pathId}
              d="M 110, 110 m -80, 0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
            />
          </defs>
          <circle
            cx="110"
            cy="110"
            r="102"
            fill={`url(#${gradId})`}
            stroke="#FEF3C7"
            strokeWidth="3"
          />
          <circle
            cx="110"
            cy="110"
            r="96"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.85"
          />
          <circle cx="110" cy="110" r="91" fill="#0A1F44" />
          <text
            fill="#FDE68A"
            fontSize="10.2"
            fontWeight="700"
            letterSpacing="2.3"
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              CERTIFIED GLOBAL MERCHANT • WORLDWIDE OPERATIONS •
            </textPath>
          </text>
        </svg>

        <div className="relative z-10 flex h-[60%] w-[60%] flex-col items-center justify-center rounded-full border-2 border-amber-300 bg-gradient-to-b from-white via-sky-50 to-white p-2 text-center shadow-inner">
          <div className="mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#0057d9] to-[#00b8d9] text-white shadow-sm sm:h-9 sm:w-9">
            <Award className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <span className="text-[8px] font-extrabold tracking-[0.18em] text-emerald-700 uppercase sm:text-[9px]">
            {tx("Verified")}
          </span>
          <span className="font-display mt-0.5 text-[10px] leading-tight font-extrabold text-[#0a1f44] sm:text-xs">
            {tx("GLOBAL MERCHANT")}
          </span>
          <span className="mt-1 rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[7px] font-bold text-amber-900 sm:text-[8px]">
            {code}
          </span>
        </div>
      </div>

      <div className="relative z-20 -mt-3 rounded-full border border-amber-200 bg-gradient-to-r from-[#0057d9] via-[#0070f3] to-[#00b8d9] px-4 py-1 text-center shadow-md">
        <p className="text-[10px] font-bold tracking-wider text-white uppercase">
          {tx(subtitle)}
        </p>
      </div>

      {size === "lg" && (
        <div className="mt-3 max-w-xs text-center">
          <p className="text-[11px] font-semibold text-slate-700">{standards}</p>
          <p className="mt-0.5 text-[10px] text-slate-500">
            {tx("Issued by")} {tx(issuer)}
          </p>
        </div>
      )}
    </div>
  );
}
