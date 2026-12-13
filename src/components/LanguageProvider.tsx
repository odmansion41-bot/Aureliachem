"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  INSTANT_DICT,
  LANG_STORAGE_KEY,
  getLanguageMeta,
  isValidLocale,
  type LocaleCode,
} from "@/lib/i18n/languages";

const CACHE_PREFIX = "aureliachem_tx_v1_";

interface LanguageContextValue {
  locale: LocaleCode;
  dir: "ltr" | "rtl";
  isTranslating: boolean;
  setLocale: (code: LocaleCode) => void;
  /** Translate any English string (static UI or dynamic DB content). */
  tx: (text: string | null | undefined) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: DEFAULT_LOCALE,
  dir: "ltr",
  isTranslating: false,
  setLocale: () => {},
  tx: (text) => text ?? "",
});

function shouldSkip(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length <= 1) return true;
  if (/^[\d\s.,:%+±\-–—/•|()[\]#]+$/.test(trimmed)) return true;
  if (/^https?:\/\//i.test(trimmed)) return true;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return true;
  return false;
}

function loadLocalCache(locale: LocaleCode): Record<string, string> {
  if (typeof window === "undefined" || locale === "en") return {};
  try {
    const raw = window.localStorage.getItem(`${CACHE_PREFIX}${locale}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object") {
      return parsed as Record<string, string>;
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

function saveLocalCache(locale: LocaleCode, map: Record<string, string>): void {
  if (typeof window === "undefined" || locale === "en") return;
  try {
    // Cap stored entries to avoid blowing localStorage quota
    const entries = Object.entries(map);
    const trimmed =
      entries.length > 600 ? Object.fromEntries(entries.slice(-600)) : map;
    window.localStorage.setItem(`${CACHE_PREFIX}${locale}`, JSON.stringify(trimmed));
  } catch {
    // ignore quota errors
  }
}

export function LanguageProvider({
  children,
  initialLocale = DEFAULT_LOCALE,
}: {
  children: ReactNode;
  initialLocale?: LocaleCode;
}) {
  const [locale, setLocaleState] = useState<LocaleCode>(initialLocale);
  const [cacheVersion, setCacheVersion] = useState(0);
  const [activeRequests, setActiveRequests] = useState(0);

  // Per-locale translation cache held in ref to avoid stale closures during batching
  const cacheRef = useRef<Partial<Record<LocaleCode, Record<string, string>>>>({});
  const pendingRef = useRef<Set<string>>(new Set());
  const inFlightRef = useRef<Set<string>>(new Set());
  const flushTimerRef = useRef<number | null>(null);
  const localeRef = useRef<LocaleCode>(locale);

  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

  // Restore stored locale on mount (works even when cookies are blocked in iframes)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
        if (isValidLocale(stored) && stored !== localeRef.current) {
          if (!cacheRef.current[stored]) {
            cacheRef.current[stored] = loadLocalCache(stored);
          }
          setLocaleState(stored);
        } else if (localeRef.current !== "en" && !cacheRef.current[localeRef.current]) {
          cacheRef.current[localeRef.current] = loadLocalCache(localeRef.current);
          setCacheVersion((v) => v + 1);
        }
      } catch {
        // ignore
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Sync <html lang dir> and cookie/localStorage whenever locale changes
  useEffect(() => {
    const meta = getLanguageMeta(locale);
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, locale);
    } catch {
      // ignore
    }
    try {
      document.cookie = `${LANG_STORAGE_KEY}=${locale}; Path=/; Max-Age=${
        60 * 60 * 24 * 365
      }; SameSite=Lax`;
    } catch {
      // ignore
    }
  }, [locale]);

  const flushPending = useCallback(async () => {
    flushTimerRef.current = null;
    const target = localeRef.current;
    if (target === "en") {
      pendingRef.current.clear();
      return;
    }

    const batch = Array.from(pendingRef.current).filter(
      (s) => !inFlightRef.current.has(`${target}:${s}`)
    );
    pendingRef.current.clear();
    if (batch.length === 0) return;

    // Split into chunks of 80 strings
    const chunks: string[][] = [];
    for (let i = 0; i < batch.length; i += 80) {
      chunks.push(batch.slice(i, i + 80));
    }

    for (const s of batch) {
      inFlightRef.current.add(`${target}:${s}`);
    }
    setActiveRequests((n) => n + chunks.length);

    await Promise.all(
      chunks.map(async (texts) => {
        try {
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ targetLang: target, texts }),
          });
          if (!res.ok) return;
          const data = (await res.json()) as {
            translations?: Record<string, string>;
          };
          if (data.translations) {
            const current = cacheRef.current[target] ?? {};
            const merged = { ...current, ...data.translations };
            cacheRef.current[target] = merged;
            saveLocalCache(target, merged);
            if (localeRef.current === target) {
              setCacheVersion((v) => v + 1);
            }
          }
        } catch {
          // keep original text on network failure
        } finally {
          for (const s of texts) {
            inFlightRef.current.delete(`${target}:${s}`);
          }
          setActiveRequests((n) => Math.max(0, n - 1));
        }
      })
    );
  }, []);

  const scheduleFlush = useCallback(() => {
    if (typeof window === "undefined") return;
    if (flushTimerRef.current !== null) return;
    flushTimerRef.current = window.setTimeout(() => {
      void flushPending();
    }, 45);
  }, [flushPending]);

  const setLocale = useCallback((code: LocaleCode) => {
    if (!isValidLocale(code)) return;
    pendingRef.current.clear();
    if (code !== "en" && !cacheRef.current[code]) {
      cacheRef.current[code] = loadLocalCache(code);
    }
    setLocaleState(code);
  }, []);

  const tx = useCallback(
    (text: string | null | undefined): string => {
      if (!text) return "";
      if (locale === "en") return text;
      if (shouldSkip(text)) return text;

      const instant = INSTANT_DICT[locale]?.[text];
      if (instant) return instant;

      const cached = cacheRef.current[locale]?.[text];
      if (cached !== undefined) return cached;

      // Queue for background batch translation (never mutates React state synchronously)
      if (!inFlightRef.current.has(`${locale}:${text}`)) {
        pendingRef.current.add(text);
        scheduleFlush();
      }
      return text;
    },
    // cacheVersion ensures consumers receive a new tx reference when translations arrive
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale, cacheVersion, scheduleFlush]
  );

  const meta = getLanguageMeta(locale);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      dir: meta.dir,
      isTranslating: activeRequests > 0,
      setLocale,
      tx,
    }),
    [locale, meta.dir, activeRequests, setLocale, tx]
  );

  return (
    <LanguageContext.Provider value={value}>
      {activeRequests > 0 && (
        <div
          className="fixed inset-x-0 top-0 z-[100] h-0.5 overflow-hidden bg-sky-100"
          aria-hidden="true"
        >
          <div className="h-full w-1/2 animate-pulse bg-gradient-to-r from-[#0057d9] via-[#00b8d9] to-[#0057d9]" />
        </div>
      )}
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
