"use client";

import { useState, type FormEvent } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Handshake,
  TrendingUp,
  Loader2,
} from "lucide-react";
import type { InquiryTrack, InquiryType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useLanguage } from "./LanguageProvider";

interface ContactFormProps {
  tracks: InquiryTrack[];
  initialType?: InquiryType;
  initialProduct?: string;
}

function TrackIcon({ type, className }: { type: InquiryType; className?: string }) {
  if (type === "partnership") return <Handshake className={className} />;
  if (type === "investment") return <TrendingUp className={className} />;
  return <MessageSquare className={className} />;
}

export function ContactForm({
  tracks,
  initialType = "enquiry",
  initialProduct = "",
}: ContactFormProps) {
  const { tx } = useLanguage();
  const [type, setType] = useState<InquiryType>(initialType);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [productInterest, setProductInterest] = useState(initialProduct);
  const [subject, setSubject] = useState(
    initialProduct ? `Quote & COA Request: ${initialProduct}` : ""
  );
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeTrack = tracks.find((t) => t.key === type) ?? tracks[0];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          fullName,
          email,
          phone,
          company,
          country,
          productInterest,
          subject,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || tx("Unable to submit your message. Please try again."));
        return;
      }

      setSubmittedRef(data.referenceCode);
      setFullName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setCountry("");
      setProductInterest("");
      setSubject("");
      setMessage("");
    } catch {
      setError(tx("Network error while submitting. Please check your connection."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* 3 Selectable Track Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {tracks.map((track) => {
          const isSelected = track.key === type;
          return (
            <button
              key={track.key}
              type="button"
              onClick={() => {
                setType(track.key);
                setSubmittedRef(null);
              }}
              className={cn(
                "flex flex-col rounded-3xl border p-5 text-start transition duration-200",
                isSelected
                  ? "border-[#0057d9] bg-gradient-to-br from-[#0057d9] to-[#0082f3] text-white shadow-[0_18px_36px_-14px_rgba(0,87,217,0.45)]"
                  : "border-sky-100 bg-white text-[#0a1f44] hover:border-sky-300 hover:bg-sky-50/40"
              )}
            >
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-2xl",
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-sky-50 text-[#0057d9]"
                )}
              >
                <TrackIcon type={track.key} className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-3.5 text-base font-extrabold">
                {tx(track.title)}
              </h3>
              <p
                className={cn(
                  "mt-1.5 flex-1 text-xs leading-relaxed",
                  isSelected ? "text-sky-100" : "text-slate-600"
                )}
              >
                {tx(track.description)}
              </p>
              <p
                className={cn(
                  "mt-3 break-all text-[11px] font-bold",
                  isSelected ? "text-white" : "text-[#0057d9]"
                )}
              >
                {track.email}
              </p>
            </button>
          );
        })}
      </div>

      {/* Form Card */}
      <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-[0_22px_50px_-24px_rgba(10,31,68,0.18)] sm:p-10">
        {submittedRef ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-display mt-5 text-2xl font-extrabold text-[#0a1f44]">
              {tx("Message Received Successfully")}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
              {tx("Thank you for contacting our")}{" "}
              <span className="font-semibold text-[#0a1f44]">
                {tx(activeTrack?.title)}
              </span>{" "}
              {tx("desk. A specialist will reply within the stated SLA.")}
            </p>
            <div className="mt-6 inline-block rounded-2xl border border-sky-200 bg-sky-50 px-6 py-3">
              <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                {tx("Reference Code")}
              </p>
              <p className="mt-0.5 font-mono text-lg font-extrabold text-[#0057d9]">
                {submittedRef}
              </p>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="rounded-full bg-[#0057d9] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#0047b3]"
              >
                {tx("Send Another Message")}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#0a1f44] sm:text-2xl">
                  {tx(activeTrack?.title)}
                </h2>
                <p className="text-xs font-medium text-emerald-700">
                  {tx(activeTrack?.sla)}
                </p>
              </div>
              <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-[#0057d9] uppercase">
                {tx(type)}
              </span>
            </div>

            {error && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0a1f44]">
                  {tx("Full Name")} *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Dr. Elena Vance"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0a1f44]">
                  {tx("Business Email")} *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0a1f44]">
                  {tx("Company / Organization")}
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="PureForm Cosmetics Ltd."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0a1f44]">
                  {tx("Phone Number")}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 010-2030"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0a1f44]">
                  {tx("Country / Region")}
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder={tx("United States, Canada, Japan...")}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#0a1f44]">
                  {type === "enquiry"
                    ? tx("Chemical / Product of Interest")
                    : type === "partnership"
                      ? tx("Partnership Focus")
                      : tx("Investment Scope / Ticket")}
                </label>
                <input
                  type="text"
                  value={productInterest}
                  onChange={(e) => setProductInterest(e.target.value)}
                  placeholder={
                    type === "enquiry"
                      ? tx("e.g., SLES 70%, Soap Noodles, Niacinamide")
                      : type === "partnership"
                        ? tx("e.g., Regional Distribution, Toll Blending")
                        : tx("e.g., Series Expansion, ESG Debt, JV")
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0a1f44]">
                {tx("Subject")} *
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={tx("Brief summary of your request")}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#0a1f44]">
                {tx("Message & Requirements")} *
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={tx(
                  "Share target quantities, delivery destination, technical specifications, or proposal details..."
                )}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                {tx(
                  "By submitting, you agree to our Privacy Policy and global trade compliance screening."
                )}
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0057d9] to-[#0095ff] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-10px_rgba(0,87,217,0.55)] transition hover:brightness-110 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {tx("Sending...")}
                  </>
                ) : (
                  <>
                    <Send className="rtl-flip h-4 w-4" />
                    {type === "partnership"
                      ? tx("Submit Partnership Request")
                      : type === "investment"
                        ? tx("Submit Investment Inquiry")
                        : tx("Submit Enquiry")}
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
