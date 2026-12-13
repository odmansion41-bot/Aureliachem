"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, Check, ChevronDown, Loader2 } from "lucide-react";
import { LANGUAGES, getLanguageMeta } from "@/lib/i18n/languages";
import { useLanguage } from "./LanguageProvider";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  variant?: "default" | "compact" | "footer";
  align?: "left" | "right";
  className?: string;
}

export function LanguageSwitcher({
  variant = "default",
  align = "right",
  className,
}: LanguageSwitcherProps) {
  const { locale, setLocale, isTranslating, tx } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const current = getLanguageMeta(locale);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative inline-block", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={tx("Language")}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#0057d9]/20",
          variant === "compact"
            ? "h-10 border-slate-200 bg-white px-2.5 text-xs text-[#0a1f44] hover:border-sky-300 hover:bg-sky-50"
            : variant === "footer"
              ? "border-sky-200 bg-white px-3.5 py-2 text-xs text-[#0a1f44] shadow-xs hover:border-sky-300"
              : "h-10 border-sky-200/90 bg-white px-3 text-xs text-[#0a1f44] hover:border-sky-300 hover:bg-sky-50"
        )}
      >
        {isTranslating ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0057d9]" />
        ) : (
          <Globe className="h-3.5 w-3.5 text-[#0057d9]" />
        )}
        <span className="text-sm leading-none" aria-hidden="true">
          {current.flag}
        </span>
        <span className={cn(variant === "compact" ? "uppercase" : "hidden sm:inline")}>
          {variant === "compact" ? current.code.toUpperCase() : current.nativeName}
        </span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-slate-400 transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={tx("Language")}
          className={cn(
            "absolute z-50 mt-2 w-52 overflow-hidden rounded-2xl border border-sky-100 bg-white p-1.5 shadow-[0_20px_50px_-15px_rgba(10,31,68,0.28)]",
            variant === "footer" ? "bottom-full mb-2 mt-0" : "top-full",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          <p className="px-2.5 py-1.5 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">
            {tx("Language")}
          </p>
          <div className="max-h-72 overflow-y-auto">
            {LANGUAGES.map((lang) => {
              const selected = lang.code === locale;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setLocale(lang.code);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition",
                    selected
                      ? "bg-sky-50 text-[#0057d9]"
                      : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-base leading-none" aria-hidden="true">
                      {lang.flag}
                    </span>
                    <span>
                      <span className="block leading-tight">{lang.nativeName}</span>
                      <span className="block text-[10px] font-normal text-slate-400">
                        {lang.name}
                      </span>
                    </span>
                  </span>
                  {selected && <Check className="h-3.5 w-3.5 text-[#0057d9]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
