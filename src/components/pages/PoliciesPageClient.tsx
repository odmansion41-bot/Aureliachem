"use client";

import Link from "next/link";
import { FileText, ShieldCheck, Calendar, CheckCircle2 } from "lucide-react";
import { CertifiedBadge } from "@/components/CertifiedBadge";
import { useLanguage } from "@/components/LanguageProvider";

interface PolicyItem {
  id: number;
  slug: string;
  title: string;
  summary: string;
  content: string;
  lastUpdated: string;
}

interface PoliciesPageClientProps {
  companyName: string;
  certBadgeTitle: string;
  certBadgeSubtitle: string;
  certBadgeCode: string;
  certBadgeStandards: string;
  certBadgeIssuer: string;
  policies: PolicyItem[];
}

export function PoliciesPageClient({
  companyName,
  certBadgeTitle,
  certBadgeSubtitle,
  certBadgeCode,
  certBadgeStandards,
  certBadgeIssuer,
  policies,
}: PoliciesPageClientProps) {
  const { tx } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section className="border-b border-sky-100 bg-gradient-to-br from-white via-[#f3f9ff] to-[#eaf6fd] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-[#0057d9] uppercase shadow-xs">
            <ShieldCheck className="h-3.5 w-3.5" />
            {tx("Governance, Legal & Regulatory")}
          </span>
          <h1 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-[#0a1f44] sm:text-5xl">
            {tx("Corporate Policies & Global Certifications")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 sm:text-lg">
            {tx(
              "Transparent legal terms, chemical safety standards, privacy commitments, and verified global merchant accreditation for"
            )}{" "}
            {companyName}.
          </p>
        </div>
      </section>

      {/* Official Certification Verification Card */}
      <section className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-[2rem] border-2 border-amber-200/80 bg-gradient-to-r from-amber-50/40 via-white to-sky-50/60 p-6 shadow-sm sm:p-8 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-4">
              <CertifiedBadge
                variant="seal"
                size="md"
                title={certBadgeTitle}
                subtitle={certBadgeSubtitle}
                code={certBadgeCode}
              />
            </div>
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {tx("Active & Verified Accreditation")}
              </div>
              <h2 className="font-display mt-2.5 text-xl font-extrabold text-[#0a1f44] sm:text-3xl">
                {tx(certBadgeTitle)} — {tx(certBadgeSubtitle)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {companyName}{" "}
                {tx(
                  "is formally accredited to manufacture, export, and execute cross-border bulk chemical merchant operations across North America, Asia-Pacific, Europe, and 60+ international jurisdictions."
                )}
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div className="rounded-2xl border border-amber-200/70 bg-white p-3">
                  <p className="font-bold text-slate-500 uppercase">
                    {tx("Certificate ID")}
                  </p>
                  <p className="mt-0.5 font-mono font-extrabold text-[#0057d9]">
                    {certBadgeCode}
                  </p>
                </div>
                <div className="rounded-2xl border border-amber-200/70 bg-white p-3">
                  <p className="font-bold text-slate-500 uppercase">
                    {tx("Standards")}
                  </p>
                  <p className="mt-0.5 font-semibold text-[#0a1f44]">
                    {certBadgeStandards}
                  </p>
                </div>
                <div className="rounded-2xl border border-amber-200/70 bg-white p-3">
                  <p className="font-bold text-slate-500 uppercase">
                    {tx("Accrediting Body")}
                  </p>
                  <p className="mt-0.5 font-semibold text-[#0a1f44]">
                    {tx(certBadgeIssuer)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Document Hub */}
      <section className="bg-[#f7fbff] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-xs lg:sticky lg:top-24">
                <h2 className="font-display text-xs font-extrabold tracking-[0.14em] text-slate-500 uppercase">
                  {tx("Policy Directory")} ({policies.length})
                </h2>
                <nav className="mt-3 flex flex-col gap-1">
                  {policies.map((policy) => (
                    <a
                      key={policy.id}
                      href={`#${policy.slug}`}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-sky-50 hover:text-[#0057d9]"
                    >
                      <FileText className="h-3.5 w-3.5 shrink-0 text-sky-500" />
                      <span className="truncate">{tx(policy.title)}</span>
                    </a>
                  ))}
                </nav>
                <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  {tx("Questions about compliance or SDS dossiers?")}{" "}
                  <Link
                    href="/contact?type=enquiry"
                    className="font-bold text-[#0057d9] hover:underline"
                  >
                    {tx("Contact our desk")}
                  </Link>
                  .
                </div>
              </div>
            </aside>

            <div className="space-y-6 sm:space-y-8 lg:col-span-8 xl:col-span-9">
              {policies.map((policy) => {
                const blocks = policy.content
                  .split(/\n\s*\n/)
                  .map((b) => b.trim())
                  .filter(Boolean);

                return (
                  <article
                    key={policy.id}
                    id={policy.slug}
                    className="scroll-mt-24 rounded-3xl border border-sky-100 bg-white p-5 shadow-[0_14px_34px_-22px_rgba(10,31,68,0.16)] sm:p-10"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                      <h2 className="font-display text-xl font-extrabold text-[#0a1f44] sm:text-2xl">
                        {tx(policy.title)}
                      </h2>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0057d9]">
                        <Calendar className="h-3.5 w-3.5" />
                        {tx("Updated")} {tx(policy.lastUpdated)}
                      </span>
                    </div>
                    <p className="mt-4 rounded-2xl bg-[#f4f9fe] p-4 text-sm font-medium text-slate-700">
                      {tx(policy.summary)}
                    </p>
                    <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
                      {blocks.map((block, idx) => {
                        const lines = block.split("\n");
                        const firstLine = lines[0];
                        const isHeading = /^\d+\.\s+/.test(firstLine);
                        if (isHeading) {
                          return (
                            <div key={idx}>
                              <h3 className="font-display text-base font-bold text-[#0a1f44]">
                                {tx(firstLine)}
                              </h3>
                              {lines.slice(1).length > 0 && (
                                <p className="mt-1.5 whitespace-pre-line">
                                  {tx(lines.slice(1).join("\n"))}
                                </p>
                              )}
                            </div>
                          );
                        }
                        return (
                          <p key={idx} className="whitespace-pre-line">
                            {tx(block)}
                          </p>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
