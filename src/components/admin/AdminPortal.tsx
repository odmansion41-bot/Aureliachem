"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Lock,
  User,
  ArrowLeft,
  Loader2,
  AlertCircle,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  adminFetch,
  clearStoredAdminToken,
  getStoredAdminToken,
  setStoredAdminToken,
} from "@/lib/admin-client";
import { AdminDashboard } from "./AdminDashboard";
import type { AdminBootstrapPayload } from "./admin-types";
import { useLanguage } from "@/components/LanguageProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { InstallAppButton } from "@/components/InstallAppButton";

interface AdminPortalProps {
  companyName: string;
  logoUrl: string;
  initialData: AdminBootstrapPayload | null;
}

export function AdminPortal({
  companyName,
  logoUrl,
  initialData,
}: AdminPortalProps) {
  const { tx, dir } = useLanguage();
  const [dashboardData, setDashboardData] =
    useState<AdminBootstrapPayload | null>(initialData);
  const [checkingSession, setCheckingSession] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sync URL cleanly to /admin when authenticated via SSR
  useEffect(() => {
    if (initialData && typeof window !== "undefined") {
      if (window.location.pathname !== "/admin") {
        try {
          window.history.replaceState(null, "", "/admin");
        } catch {
          // ignore
        }
      }
    }
  }, [initialData]);

  // If no SSR cookie session, check for a stored Bearer token ONCE on mount.
  // Never performs a hard redirect — renders login form cleanly if missing/expired.
  useEffect(() => {
    if (initialData) return;
    let cancelled = false;

    const restore = async () => {
      const token = getStoredAdminToken();
      if (!token) return;
      if (!cancelled) setCheckingSession(true);
      try {
        const res = await adminFetch("/api/admin/bootstrap", {
          cache: "no-store",
        });
        if (cancelled) return;
        if (res.ok) {
          const payload = (await res.json()) as AdminBootstrapPayload;
          if (!cancelled) {
            setDashboardData(payload);
            try {
              window.history.replaceState(null, "", "/admin");
            } catch {
              // ignore
            }
          }
        } else if (res.status === 401) {
          clearStoredAdminToken();
        }
      } catch {
        // stay on login form if network probe fails
      } finally {
        if (!cancelled) setCheckingSession(false);
      }
    };

    void restore();
    return () => {
      cancelled = true;
    };
  }, [initialData]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        cache: "no-store",
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      let data: {
        ok?: boolean;
        token?: string;
        error?: string;
        bootstrap?: AdminBootstrapPayload;
      } = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            `${tx("Invalid username or password.")} (${res.status})`
        );
        return;
      }

      if (data.token) {
        setStoredAdminToken(data.token);
      }

      // Mount the Admin Dashboard immediately in-place (zero page reload,
      // zero cookie/iframe redirect loop!).
      if (data.bootstrap) {
        try {
          window.history.replaceState(null, "", "/admin");
        } catch {
          // ignore
        }
        setDashboardData(data.bootstrap);
        setPassword("");
        return;
      }

      // Secondary fallback: fetch bootstrap using the just-stored token
      const bootRes = await adminFetch("/api/admin/bootstrap", {
        cache: "no-store",
      });
      if (bootRes.ok) {
        const payload = (await bootRes.json()) as AdminBootstrapPayload;
        try {
          window.history.replaceState(null, "", "/admin");
        } catch {
          // ignore
        }
        setDashboardData(payload);
        setPassword("");
        return;
      }

      setError(tx("Signed in, but failed to load dashboard data. Please retry."));
    } catch {
      setError(tx("Network error. Please check your connection and try again."));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await adminFetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore network error
    }
    clearStoredAdminToken();
    setDashboardData(null);
    setPassword("");
    try {
      window.history.replaceState(null, "", "/admin/login");
    } catch {
      // ignore
    }
  };

  if (dashboardData) {
    return <AdminDashboard {...dashboardData} onLogout={handleLogout} />;
  }

  if (checkingSession) {
    return (
      <div className="bg-lab-grid flex min-h-dvh flex-col items-center justify-center bg-gradient-to-br from-[#f2f8ff] via-white to-[#e6f4fc] px-4">
        <div className="w-full max-w-sm rounded-3xl border border-sky-100 bg-white p-8 text-center shadow-[0_24px_50px_-20px_rgba(10,31,68,0.18)]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#0057d9]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-[#0a1f44]">
            <Loader2 className="h-4 w-4 animate-spin text-[#0057d9]" />
            {tx("Opening Admin Portal...")}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-lab-grid pt-safe pb-safe flex min-h-dvh flex-col items-center justify-center bg-gradient-to-br from-[#f2f8ff] via-white to-[#e6f4fc] px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-5 flex items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-[#0057d9]"
          >
            <ArrowLeft className="rtl-flip h-3.5 w-3.5" />
            {tx("Back to")} {companyName}
          </Link>
          <div className="flex items-center gap-1.5">
            <LanguageSwitcher
              variant="compact"
              align={dir === "rtl" ? "left" : "right"}
            />
            <InstallAppButton variant="compact" />
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-sky-100 bg-white p-6 shadow-[0_28px_60px_-22px_rgba(10,31,68,0.2)] sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoUrl || "/images/logo-mark.png"}
                alt={companyName}
                className="h-11 w-11 object-contain"
              />
            </div>
            <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1 text-[11px] font-bold tracking-wider text-[#0057d9] uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              {tx("Admin CMS Portal")}
            </span>
            <h1 className="font-display mt-3 text-2xl font-extrabold text-[#0a1f44]">
              {tx("Sign in to manage site")}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {tx("Authorized administrators only")} • {companyName}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="admin-username"
                className="mb-1.5 block text-xs font-bold text-[#0a1f44]"
              >
                {tx("Username")}
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  required
                  autoComplete="username"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={tx("Enter username")}
                  className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-10 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-bold text-[#0a1f44]"
              >
                {tx("Password")}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={tx("Enter password")}
                  className="w-full rounded-xl border border-slate-200 py-3 pr-11 pl-10 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? tx("Hide password") : tx("Show password")}
                  className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition hover:text-slate-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0057d9] to-[#0095ff] py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {tx("Signing in...")}
                </>
              ) : (
                tx("Sign In to Dashboard")
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
