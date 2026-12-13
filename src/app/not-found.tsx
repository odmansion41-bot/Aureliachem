"use client";

import Link from "next/link";
import { ArrowLeft, FlaskConical } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function NotFound() {
  const { tx } = useLanguage();
  return (
    <div className="bg-lab-grid flex min-h-dvh flex-col items-center justify-center bg-[#f4f9fe] px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-[#0057d9]">
        <FlaskConical className="h-8 w-8" />
      </div>
      <h1 className="font-display mt-6 text-3xl font-extrabold text-[#0a1f44] sm:text-4xl">
        404 — {tx("Page Not Found")}
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        {tx("The page you requested does not exist or may have been moved.")}
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0057d9] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#0047b3]"
      >
        <ArrowLeft className="rtl-flip h-4 w-4" />
        {tx("Return to Homepage")}
      </Link>
    </div>
  );
}
