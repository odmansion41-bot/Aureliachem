"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CertifiedBadge } from "@/components/CertifiedBadge";
import { useLanguage } from "@/components/LanguageProvider";
import type { ContactContent, InquiryTrack, InquiryType } from "@/lib/types";

interface ContactBranch {
  id: number;
  country: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  isHq: boolean;
}

interface ContactPageClientProps {
  contact: ContactContent;
  primaryEmail: string;
  partnershipsEmail: string;
  investorsEmail: string;
  primaryPhone: string;
  certBadgeTitle: string;
  certBadgeSubtitle: string;
  certBadgeCode: string;
  branches: ContactBranch[];
}

function ContactFormWithParams({ tracks }: { tracks: InquiryTrack[] }) {
  const searchParams = useSearchParams();
  const rawType = searchParams.get("type");
  const initialType: InquiryType =
    rawType === "partnership" || rawType === "investment"
      ? rawType
      : "enquiry";
  const initialProduct = searchParams.get("product") ?? "";

  return (
    <ContactForm
      key={`${initialType}:${initialProduct}`}
      tracks={tracks}
      initialType={initialType}
      initialProduct={initialProduct}
    />
  );
}

export function ContactPageClient({
  contact,
  primaryEmail,
  partnershipsEmail,
  investorsEmail,
  primaryPhone,
  certBadgeTitle,
  certBadgeSubtitle,
  certBadgeCode,
  branches,
}: ContactPageClientProps) {
  const { tx } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-sky-100 bg-gradient-to-br from-white via-[#f3f9ff] to-[#e8f6fc] py-14 sm:py-20">
        <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-sky-300/25 blur-3xl" />
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-[#0057d9] uppercase shadow-xs">
            {tx(contact.heroEyebrow)}
          </span>
          <h1 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-[#0a1f44] sm:text-5xl">
            {tx(contact.heroTitle)}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-lg">
            {tx(contact.heroSubtitle)}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#f7fbff] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <Suspense fallback={<ContactForm tracks={contact.tracks} />}>
                <ContactFormWithParams tracks={contact.tracks} />
              </Suspense>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs">
                <h3 className="font-display text-lg font-extrabold text-[#0a1f44]">
                  {tx("Direct Channels")}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {tx(contact.responseNote)}
                </p>

                <div className="mt-5 space-y-3.5 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0057d9]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-slate-500 uppercase">
                        {tx("Enquiries")}
                      </p>
                      <a
                        href={`mailto:${primaryEmail}`}
                        className="break-all font-semibold text-[#0a1f44] hover:text-[#0057d9]"
                      >
                        {primaryEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0057d9]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-slate-500 uppercase">
                        {tx("Partnerships")}
                      </p>
                      <a
                        href={`mailto:${partnershipsEmail}`}
                        className="break-all font-semibold text-[#0a1f44] hover:text-[#0057d9]"
                      >
                        {partnershipsEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0057d9]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-slate-500 uppercase">
                        {tx("Investment Relations")}
                      </p>
                      <a
                        href={`mailto:${investorsEmail}`}
                        className="break-all font-semibold text-[#0a1f44] hover:text-[#0057d9]"
                      >
                        {investorsEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0057d9]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold text-slate-500 uppercase">
                        {tx("Global Switchboard")}
                      </p>
                      <p className="font-semibold text-[#0a1f44]" dir="ltr">
                        {primaryPhone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0057d9]">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold text-slate-500 uppercase">
                        {tx("Office Hours")}
                      </p>
                      <p className="text-xs font-medium text-slate-700">
                        {tx(contact.officeHours)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Branch Directory */}
              <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs">
                <h3 className="font-display text-lg font-extrabold text-[#0a1f44]">
                  {tx("Regional Offices")}
                </h3>
                <div className="mt-4 divide-y divide-slate-100">
                  {branches.map((b) => (
                    <div key={b.id} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-sm font-bold text-[#0a1f44]">
                          {tx(b.country)} — {tx(b.city)}
                        </p>
                        {b.isHq && (
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-800 uppercase">
                            HQ
                          </span>
                        )}
                      </div>
                      <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-600">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-500" />
                        {b.address}
                      </p>
                      <p className="mt-1 break-all text-xs font-medium text-[#0057d9]">
                        <span dir="ltr">{b.phone}</span> • {b.email}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certified Badge */}
              <div className="flex flex-col items-center rounded-3xl border border-amber-200/80 bg-gradient-to-b from-amber-50/50 to-white p-6 text-center">
                <CertifiedBadge
                  variant="sticker"
                  title={certBadgeTitle}
                  subtitle={certBadgeSubtitle}
                  code={certBadgeCode}
                />
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-500" />
                  {tx("Verified for international B2B trade & investment")}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
