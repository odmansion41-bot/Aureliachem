"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight, Lock } from "lucide-react";
import { CertifiedBadge } from "./CertifiedBadge";
import { InstallAppButton } from "./InstallAppButton";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "./LanguageProvider";

interface FooterBranch {
  id: number;
  country: string;
  city: string;
  phone: string;
  isHq: boolean;
}

interface FooterPolicy {
  id: number;
  slug: string;
  title: string;
}

interface SiteFooterProps {
  companyName: string;
  tagline: string;
  logoUrl: string;
  footerAbout: string;
  copyrightText: string;
  primaryEmail: string;
  primaryPhone: string;
  hqAddress: string;
  certBadgeTitle: string;
  certBadgeSubtitle: string;
  certBadgeCode: string;
  branches: FooterBranch[];
  policies: FooterPolicy[];
}

export function SiteFooter({
  companyName,
  tagline,
  logoUrl,
  footerAbout,
  copyrightText,
  primaryEmail,
  primaryPhone,
  hqAddress,
  certBadgeTitle,
  certBadgeSubtitle,
  certBadgeCode,
  branches,
  policies,
}: SiteFooterProps) {
  const { tx, dir } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="pb-safe relative border-t border-sky-100 bg-gradient-to-b from-[#f4f9fe] to-[#eaf2fb]">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 sm:pt-16 sm:pb-10 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-sky-100 bg-white shadow-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logoUrl || "/images/logo-mark.png"}
                  alt={`${companyName} logo`}
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-9 object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold tracking-tight text-[#0a1f44]">
                  {companyName}
                </p>
                <p className="text-xs font-medium text-slate-500">
                  {tx(tagline)}
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              {tx(footerAbout)}
            </p>

            <div className="mt-5 flex flex-col items-start gap-3">
              <Link href="/policies#global-merchant-compliance-policy">
                <CertifiedBadge
                  variant="sticker"
                  title={certBadgeTitle}
                  subtitle={certBadgeSubtitle}
                  code={certBadgeCode}
                />
              </Link>
              <InstallAppButton variant="footer" />
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#0a1f44] uppercase">
              {tx("Company")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-slate-600 transition hover:text-[#0057d9]"
                >
                  {tx("Home & Catalog")}
                </Link>
              </li>
              <li>
                <Link
                  href="/#videos"
                  className="text-slate-600 transition hover:text-[#0057d9]"
                >
                  {tx("Production Videos")}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-600 transition hover:text-[#0057d9]"
                >
                  {tx("About Us")}
                </Link>
              </li>
              <li>
                <Link
                  href="/about#branches"
                  className="text-slate-600 transition hover:text-[#0057d9]"
                >
                  {tx("Global Branches")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?type=enquiry"
                  className="text-slate-600 transition hover:text-[#0057d9]"
                >
                  {tx("Product Enquiries")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?type=partnership"
                  className="text-slate-600 transition hover:text-[#0057d9]"
                >
                  {tx("Partnerships")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?type=investment"
                  className="inline-flex items-center gap-1 font-medium text-[#0057d9] transition hover:underline"
                >
                  {tx("Investor Relations")}
                  <ArrowUpRight className="rtl-flip h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#0a1f44] uppercase">
              {tx("Policies & Compliance")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {policies.map((policy) => (
                <li key={policy.id}>
                  <Link
                    href={`/policies#${policy.slug}`}
                    className="text-slate-600 transition hover:text-[#0057d9]"
                  >
                    {tx(policy.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Global Offices & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.14em] text-[#0a1f44] uppercase">
              {tx("Global Offices")}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {branches.map((branch) => (
                <li key={branch.id} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0057d9]" />
                  <div>
                    <p className="font-semibold text-[#0a1f44]">
                      {tx(branch.country)}{" "}
                      {branch.isHq && (
                        <span className="ms-1 rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-[#0057d9] uppercase">
                          HQ
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-slate-600">
                      {tx(branch.city)} • <span dir="ltr">{branch.phone}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2 border-t border-sky-200/70 pt-4 text-xs text-slate-600">
              <a
                href={`mailto:${primaryEmail}`}
                className="flex items-center gap-2 transition hover:text-[#0057d9]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#0057d9]" />
                <span className="break-all">{primaryEmail}</span>
              </a>
              <a
                href={`tel:${primaryPhone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2 transition hover:text-[#0057d9]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#0057d9]" />
                <span dir="ltr">{primaryPhone}</span>
              </a>
              <p className="pt-1 leading-relaxed text-slate-500">{hqAddress}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Language Switcher & fainted Admin Access */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-sky-200/80 pt-6 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <p className="text-xs text-slate-500">
              &copy; {year} {tx(copyrightText)}
            </p>
            <LanguageSwitcher
              variant="footer"
              align={dir === "rtl" ? "right" : "left"}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500">
            <Link href="/policies#privacy-policy" className="py-1 hover:text-[#0057d9]">
              {tx("Privacy")}
            </Link>
            <Link href="/policies#terms-of-service" className="py-1 hover:text-[#0057d9]">
              {tx("Terms")}
            </Link>
            <Link href="/policies#cookie-policy" className="py-1 hover:text-[#0057d9]">
              {tx("Cookies")}
            </Link>
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            {/* Intentionally fainted, discreet admin portal link with accessible tap area */}
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-[11px] font-normal text-slate-500 opacity-35 transition-opacity duration-300 hover:opacity-90 focus:opacity-100"
              aria-label={tx("Admin Access")}
            >
              <Lock className="h-2.5 w-2.5" />
              <span>{tx("Admin Access")}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
