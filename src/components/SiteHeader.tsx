"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "./LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { InstallAppButton } from "./InstallAppButton";

interface SiteHeaderProps {
  companyName: string;
  tagline: string;
  logoUrl: string;
  certBadgeTitle: string;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/policies", label: "Policies" },
];

export function SiteHeader({
  companyName,
  tagline,
  logoUrl,
  certBadgeTitle,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const { tx, dir } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "pt-safe sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-sky-100/90 bg-white/95 shadow-[0_8px_30px_-16px_rgba(10,31,68,0.16)] backdrop-blur-xl"
          : "border-b border-slate-100/80 bg-white/88 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-2 px-3 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-sky-100 bg-white shadow-xs transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoUrl || "/images/logo-mark.png"}
              alt={`${companyName} logo`}
              width={36}
              height={36}
              decoding="async"
              className="h-8 w-8 object-contain sm:h-9 sm:w-9"
            />
          </div>
          <div className="min-w-0">
            <span className="font-display block truncate text-base leading-tight font-extrabold tracking-tight text-[#0a1f44] sm:text-lg xl:text-xl">
              {companyName}
            </span>
            <span className="hidden truncate text-[11px] font-medium text-slate-500 sm:block">
              {tx(tagline)}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap transition-all xl:px-4",
                  isActive
                    ? "bg-sky-50 text-[#0057d9]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#0a1f44]"
                )}
              >
                {tx(link.label)}
                {isActive && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#0057d9] to-[#00b8d9]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher
            variant="compact"
            align={dir === "rtl" ? "left" : "right"}
          />
          <InstallAppButton variant="header" />
          <Link
            href="/policies#global-merchant-compliance-policy"
            className="hidden h-10 items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50/70 px-3 text-xs font-semibold text-amber-900 transition hover:border-amber-300 hover:bg-amber-50 2xl:inline-flex"
            title={tx(certBadgeTitle)}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-amber-600" />
            <span>{tx("Global Certified")}</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0057d9] to-[#0095ff] px-4 text-xs font-bold whitespace-nowrap text-white shadow-[0_8px_20px_-6px_rgba(0,87,217,0.5)] transition hover:brightness-110 xl:px-5 xl:text-sm"
          >
            <span>{tx("Get in Touch")}</span>
            <ArrowUpRight className="rtl-flip h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Actions + Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <LanguageSwitcher
            variant="compact"
            align={dir === "rtl" ? "left" : "right"}
          />
          <InstallAppButton variant="compact" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0a1f44] transition hover:bg-slate-50"
            aria-label={tx("Toggle navigation menu")}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="pb-safe max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-slate-100 bg-white px-4 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-semibold transition",
                    isActive
                      ? "bg-sky-50 text-[#0057d9]"
                      : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {tx(link.label)}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4 pb-2">
            <InstallAppButton variant="mobile" />
            <Link
              href="/policies#global-merchant-compliance-policy"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-900"
            >
              <ShieldCheck className="h-4 w-4 text-amber-600" />
              {tx(certBadgeTitle)}
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0057d9] to-[#0095ff] px-4 py-3 text-sm font-semibold text-white shadow-md"
            >
              {tx("Get in Touch")}
              <ArrowUpRight className="rtl-flip h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
