"use client";

import { Download, CheckCircle2, Smartphone } from "lucide-react";
import { usePwa } from "./PwaProvider";
import { useLanguage } from "./LanguageProvider";
import { cn } from "@/lib/utils";

interface InstallAppButtonProps {
  variant?: "header" | "hero" | "footer" | "compact" | "mobile";
  className?: string;
}

export function InstallAppButton({
  variant = "header",
  className,
}: InstallAppButtonProps) {
  const { isInstalled, triggerInstall, openInstallModal, canInstallNatively } =
    usePwa();
  const { tx } = useLanguage();

  const handleClick = () => {
    if (canInstallNatively && !isInstalled) {
      void triggerInstall();
    } else {
      openInstallModal();
    }
  };

  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={handleClick}
        title={isInstalled ? tx("App Installed") : tx("Download App")}
        aria-label={isInstalled ? tx("App Installed") : tx("Download App")}
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-full border border-sky-200 bg-white text-[#0057d9] transition hover:bg-sky-50",
          isInstalled && "border-emerald-200 bg-emerald-50 text-emerald-700",
          className
        )}
      >
        {isInstalled ? (
          <CheckCircle2 className="h-4 w-4" />
        ) : (
          <Download className="h-4 w-4" />
        )}
      </button>
    );
  }

  if (variant === "mobile") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-bold text-[#0057d9] transition hover:bg-sky-100",
          isInstalled && "border-emerald-200 bg-emerald-50 text-emerald-700",
          className
        )}
      >
        {isInstalled ? (
          <CheckCircle2 className="h-4 w-4" />
        ) : (
          <Download className="h-4 w-4" />
        )}
        <span>{isInstalled ? tx("App Installed") : tx("Download App")}</span>
      </button>
    );
  }

  if (variant === "hero") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-4 py-2 text-xs font-bold text-[#0057d9] shadow-xs backdrop-blur-sm transition hover:border-[#0057d9]/50 hover:bg-sky-50",
          isInstalled && "border-emerald-200 bg-emerald-50 text-emerald-700",
          className
        )}
      >
        {isInstalled ? (
          <CheckCircle2 className="h-3.5 w-3.5" />
        ) : (
          <Smartphone className="h-3.5 w-3.5" />
        )}
        <span>
          {isInstalled
            ? tx("App Installed")
            : tx("Download App (iOS & Android)")}
        </span>
      </button>
    );
  }

  if (variant === "footer") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={cn(
          "group inline-flex w-full items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-white px-4 py-3 text-left shadow-xs transition hover:border-[#0057d9] hover:shadow-sm sm:w-auto",
          className
        )}
      >
        <span className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0057d9] to-[#00b8d9] text-white">
            {isInstalled ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <Download className="h-5 w-5" />
            )}
          </span>
          <span>
            <span className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              {tx("iOS • Android • Desktop")}
            </span>
            <span className="font-display block text-sm font-extrabold text-[#0a1f44]">
              {isInstalled ? tx("App Installed") : tx("Download App")}
            </span>
          </span>
        </span>
      </button>
    );
  }

  // header variant
  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "inline-flex h-10 items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50/80 px-3.5 text-xs font-bold text-[#0057d9] transition hover:border-sky-300 hover:bg-sky-100",
        isInstalled && "border-emerald-200 bg-emerald-50 text-emerald-700",
        className
      )}
    >
      {isInstalled ? (
        <CheckCircle2 className="h-3.5 w-3.5" />
      ) : (
        <Download className="h-3.5 w-3.5" />
      )}
      <span className="hidden xl:inline">
        {isInstalled ? tx("App Installed") : tx("Download App")}
      </span>
    </button>
  );
}
