"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  Download,
  Smartphone,
  Monitor,
  Share,
  PlusSquare,
  MoreVertical,
  CheckCircle2,
  X,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

type PlatformKind = "ios" | "android" | "desktop";

interface PwaContextValue {
  canInstallNatively: boolean;
  isInstalled: boolean;
  isInIframe: boolean;
  platform: PlatformKind;
  openInstallModal: () => void;
  triggerInstall: () => Promise<void>;
}

const PwaContext = createContext<PwaContextValue>({
  canInstallNatively: false,
  isInstalled: false,
  isInIframe: false,
  platform: "desktop",
  openInstallModal: () => {},
  triggerInstall: async () => {},
});

function detectPlatform(): PlatformKind {
  if (typeof navigator === "undefined") return "desktop";
  const ua = navigator.userAgent || "";
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isIOS) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "desktop";
}

function checkStandalone(): boolean {
  if (typeof window === "undefined") return false;
  const mq = window.matchMedia?.("(display-mode: standalone)")?.matches;
  const iosStandalone = (window.navigator as Navigator & { standalone?: boolean })
    .standalone;
  return Boolean(mq || iosStandalone);
}

export function PwaProvider({
  children,
  appName = "AureliaChem Global",
  logoUrl = "/images/logo-mark.png",
}: {
  children: ReactNode;
  appName?: string;
  logoUrl?: string;
}) {
  const { tx } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [platform, setPlatform] = useState<PlatformKind>("desktop");
  const [isInIframe, setIsInIframe] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<PlatformKind>("android");
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    const detected = detectPlatform();
    const timer = window.setTimeout(() => {
      setPlatform(detected);
      setActiveTab(detected);
      setIsInstalled(checkStandalone());
      try {
        setIsInIframe(window.self !== window.top);
      } catch {
        setIsInIframe(true);
      }
    }, 0);

    // Defer Service Worker registration until after window load so it doesn't
    // compete with initial paint and critical assets on slow mobile networks.
    const registerSw = () => {
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker
          .register("/sw.js", { scope: "/" })
          .catch(() => {
            // ignore SW registration failure in restricted sandboxes
          });
      }
    };
    if (document.readyState === "complete") {
      window.setTimeout(registerSw, 1000);
    } else {
      window.addEventListener("load", registerSw, { once: true });
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setModalOpen(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", registerSw);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const triggerInstall = useCallback(async () => {
    if (deferredPrompt) {
      setInstalling(true);
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === "accepted") {
          setIsInstalled(true);
          setDeferredPrompt(null);
          setModalOpen(false);
        }
      } catch {
        setModalOpen(true);
      } finally {
        setInstalling(false);
      }
      return;
    }
    setModalOpen(true);
  }, [deferredPrompt]);

  const openInstallModal = useCallback(() => {
    setActiveTab(platform);
    setModalOpen(true);
  }, [platform]);

  const value = useMemo<PwaContextValue>(
    () => ({
      canInstallNatively: Boolean(deferredPrompt),
      isInstalled,
      isInIframe,
      platform,
      openInstallModal,
      triggerInstall,
    }),
    [deferredPrompt, isInstalled, isInIframe, platform, openInstallModal, triggerInstall]
  );

  return (
    <PwaContext.Provider value={value}>
      {children}

      {modalOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-[#0a1f44]/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={tx("Download App")}
        >
          <div
            className="pb-safe max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-sky-100 bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logoUrl || "/images/logo-mark.png"}
                    alt={appName}
                    className="h-10 w-10 object-contain"
                  />
                </div>
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#0a1f44]">
                    {tx("Install App")} — {appName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {tx("Fast, full-screen access on iPhone, Android & Desktop")}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={tx("Close")}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isInstalled ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <p className="font-display mt-2 text-base font-extrabold text-emerald-900">
                  {tx("App Installed")}
                </p>
                <p className="mt-1 text-xs text-emerald-700">
                  {tx("You are already using the installed app on this device.")}
                </p>
              </div>
            ) : (
              <>
                {deferredPrompt && (
                  <button
                    type="button"
                    disabled={installing}
                    onClick={triggerInstall}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0057d9] to-[#0095ff] px-5 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
                  >
                    <Download className="h-4 w-4" />
                    {installing
                      ? tx("Opening installer...")
                      : tx("Install Now (One-Tap)")}
                  </button>
                )}

                {isInIframe && (
                  <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                    <p className="font-bold">
                      {tx("Viewing inside a preview window?")}
                    </p>
                    <p className="mt-1 text-amber-800">
                      {tx(
                        "Open the app in a full browser tab to trigger one-tap installation on your device."
                      )}
                    </p>
                    <a
                      href={typeof window !== "undefined" ? window.location.origin : "/"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-amber-700"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {tx("Open in Full Browser")}
                    </a>
                  </div>
                )}

                {/* Platform Tabs */}
                <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1">
                  {(
                    [
                      { key: "ios", label: "iPhone / iPad", icon: Smartphone },
                      { key: "android", label: "Android", icon: Smartphone },
                      { key: "desktop", label: "Desktop", icon: Monitor },
                    ] as const
                  ).map((t) => {
                    const Icon = t.icon;
                    const selected = activeTab === t.key;
                    return (
                      <button
                        key={t.key}
                        type="button"
                        onClick={() => setActiveTab(t.key)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-xs font-bold transition ${
                          selected
                            ? "bg-white text-[#0057d9] shadow-xs"
                            : "text-slate-600 hover:text-[#0a1f44]"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{tx(t.label)}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Instructions */}
                <div className="mt-4 space-y-3 rounded-2xl border border-sky-100 bg-[#f6fafe] p-4 text-xs text-slate-700">
                  {activeTab === "ios" && (
                    <>
                      <Step
                        num={1}
                        icon={<Share className="h-4 w-4 text-[#0057d9]" />}
                        text={tx(
                          "Open this website in Safari on your iPhone or iPad and tap the Share button at the bottom bar."
                        )}
                      />
                      <Step
                        num={2}
                        icon={<PlusSquare className="h-4 w-4 text-[#0057d9]" />}
                        text={tx(
                          "Scroll down the menu and tap \"Add to Home Screen\"."
                        )}
                      />
                      <Step
                        num={3}
                        icon={<CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                        text={tx(
                          "Tap \"Add\" in the top-right corner. The app icon will appear on your Home Screen."
                        )}
                      />
                    </>
                  )}
                  {activeTab === "android" && (
                    <>
                      <Step
                        num={1}
                        icon={<MoreVertical className="h-4 w-4 text-[#0057d9]" />}
                        text={tx(
                          "Open this website in Chrome on your Android phone and tap the three-dot menu (⋮) in the top-right corner."
                        )}
                      />
                      <Step
                        num={2}
                        icon={<Download className="h-4 w-4 text-[#0057d9]" />}
                        text={tx(
                          "Tap \"Install app\" or \"Add to Home screen\"."
                        )}
                      />
                      <Step
                        num={3}
                        icon={<CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                        text={tx(
                          "Confirm \"Install\" to add the app to your home screen and app drawer."
                        )}
                      />
                    </>
                  )}
                  {activeTab === "desktop" && (
                    <>
                      <Step
                        num={1}
                        icon={<Monitor className="h-4 w-4 text-[#0057d9]" />}
                        text={tx(
                          "In Chrome or Edge (Windows, Mac, Linux), click the Install icon on the right side of the address bar."
                        )}
                      />
                      <Step
                        num={2}
                        icon={<Download className="h-4 w-4 text-[#0057d9]" />}
                        text={tx(
                          "On macOS Safari, choose File → \"Add to Dock\" from the menu bar."
                        )}
                      />
                      <Step
                        num={3}
                        icon={<CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                        text={tx(
                          "Launch the app anytime as a standalone desktop window with offline support."
                        )}
                      />
                    </>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span>
                    {tx("No app store needed • Free • Auto-updates • Offline ready")}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </PwaContext.Provider>
  );
}

function Step({
  num,
  icon,
  text,
}: {
  num: number;
  icon: ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0057d9] text-[11px] font-extrabold text-white">
        {num}
      </span>
      <div className="flex flex-1 items-start gap-2 pt-0.5 leading-relaxed">
        <span className="mt-0.5 shrink-0">{icon}</span>
        <span>{text}</span>
      </div>
    </div>
  );
}

export function usePwa(): PwaContextValue {
  return useContext(PwaContext);
}
