"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

const STORAGE_KEY = "aureliachem_cookie_notice_v1";

export function CookieBanner() {
  const { tx } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const accepted = window.localStorage.getItem(STORAGE_KEY);
        if (!accepted) setVisible(true);
      } catch {
        // ignore storage errors
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed right-3 bottom-3 left-3 z-30 mx-auto max-w-md rounded-2xl border border-sky-100 bg-white/95 p-4 shadow-[0_20px_50px_-15px_rgba(10,31,68,0.25)] backdrop-blur-lg sm:right-auto sm:bottom-5 sm:left-5">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0057d9]">
          <Cookie className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs leading-relaxed text-slate-600">
            {tx(
              "We use essential cookies to ensure site security and reliable navigation. Review our"
            )}{" "}
            <Link
              href="/policies#cookie-policy"
              className="font-semibold text-[#0057d9] underline-offset-2 hover:underline"
            >
              {tx("Cookie Policy")}
            </Link>{" "}
            {tx("and")}{" "}
            <Link
              href="/policies#privacy-policy"
              className="font-semibold text-[#0057d9] underline-offset-2 hover:underline"
            >
              {tx("Privacy Policy")}
            </Link>
            .
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={dismiss}
              className="rounded-lg bg-[#0057d9] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0047b3]"
            >
              {tx("Accept & Continue")}
            </button>
            <button
              type="button"
              onClick={dismiss}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
            >
              {tx("Dismiss")}
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label={tx("Close")}
          className="text-slate-400 transition hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
