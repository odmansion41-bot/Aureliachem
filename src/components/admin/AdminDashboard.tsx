"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Palette,
  Home,
  FlaskConical,
  Film,
  Info,
  Globe,
  Phone,
  FileText,
  Inbox,
  ShieldCheck,
  LogOut,
  ExternalLink,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
  Clock,
  Bell,
  CheckCheck,
  Trash2,
  Images,
  Search,
  RefreshCw,
  Database,
  Smartphone,
  Languages,
  Award,
  Mail,
  MessageSquare,
  Handshake,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { adminFetch, clearStoredAdminToken } from "@/lib/admin-client";
import type {
  AdminBootstrapPayload,
  AdminInquiryDTO,
  AdminNotificationDTO,
  AdminSettingsDTO,
  AdminTabKey,
  InquiryFilterKey,
} from "./admin-types";
import {
  BrandSettingsTab,
  HomepageSettingsTab,
  AboutSettingsTab,
  ContactSettingsTab,
  SecurityTab,
} from "./AdminSettingsTabs";
import {
  ProductsTab,
  VideosTab,
  BranchesTab,
  MilestonesTab,
  PoliciesTab,
} from "./AdminCatalogTabs";
import { AdminMessagesTab } from "./AdminMessagesTab";
import {
  MediaLibraryTab,
  NotificationsTab,
  NotificationTypeIcon,
  notificationTone,
} from "./AdminExtraTabs";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { InstallAppButton } from "@/components/InstallAppButton";
import { useLanguage } from "@/components/LanguageProvider";
import { cn, formatDate, formatRelativeTime } from "@/lib/utils";

export interface AdminDashboardProps extends AdminBootstrapPayload {
  onLogout?: () => Promise<void> | void;
}

interface SidebarNavItem {
  id: string;
  tab: AdminTabKey;
  inquiryFilter?: InquiryFilterKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  subItem?: boolean;
  totalHint?: number;
}

export function AdminDashboard({
  adminUsername,
  adminDisplayName,
  initialSettings,
  initialCategories,
  initialProducts,
  initialVideos,
  initialBranches,
  initialMilestones,
  initialPolicies,
  initialInquiries,
  initialNotifications,
  onLogout,
}: AdminDashboardProps) {
  const { tx, dir } = useLanguage();
  const [tab, setTab] = useState<AdminTabKey>("overview");
  const [inquiryFilter, setInquiryFilter] = useState<InquiryFilterKey>("all");
  const [activeInquiryId, setActiveInquiryId] = useState<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const [settings, setSettings] = useState(initialSettings);
  const [categories, setCategories] = useState(initialCategories);
  const [products, setProducts] = useState(initialProducts);
  const [videos, setVideos] = useState(initialVideos);
  const [branches, setBranches] = useState(initialBranches);
  const [milestones, setMilestones] = useState(initialMilestones);
  const [policies, setPolicies] = useState(initialPolicies);
  const [inquiries, setInquiries] =
    useState<AdminInquiryDTO[]>(initialInquiries);
  const [notifications, setNotifications] = useState<AdminNotificationDTO[]>(
    initialNotifications ?? []
  );

  const [savingSettings, setSavingSettings] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(
    null
  );

  const bellRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLDivElement | null>(null);

  const notify = useCallback((msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type });
    window.setTimeout(() => setToast(null), 3500);
  }, []);

  // Close popovers on outside click / Escape
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(e.target as Node)) {
        setBellOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBellOpen(false);
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Fetch latest notifications
  const refreshNotifications = useCallback(async () => {
    try {
      const res = await adminFetch("/api/admin/notifications", {
        cache: "no-store",
      });
      if (res.ok) {
        const rows = (await res.json()) as AdminNotificationDTO[];
        setNotifications(rows);
      }
    } catch {
      // ignore background poll errors
    }
  }, []);

  // Fetch latest contact-page inquiries (enquiries, partnerships, investments)
  const refreshInquiries = useCallback(async () => {
    try {
      const res = await adminFetch("/api/admin/inquiries", {
        cache: "no-store",
      });
      if (res.ok) {
        const rows = (await res.json()) as AdminInquiryDTO[];
        setInquiries(rows);
      }
    } catch {
      // ignore background poll errors
    }
  }, []);

  // Live poll both notifications and inquiries every 25s while the tab is visible
  // (pauses in background so Neon free-tier compute can scale to zero when idle)
  useEffect(() => {
    const poll = () => {
      if (typeof document !== "undefined" && document.visibilityState === "hidden") {
        return;
      }
      void refreshNotifications();
      void refreshInquiries();
    };
    const id = window.setInterval(poll, 25000);
    const onVisible = () => {
      if (document.visibilityState === "visible") poll();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [refreshNotifications, refreshInquiries]);

  const syncAll = useCallback(async () => {
    setSyncing(true);
    try {
      const res = await adminFetch("/api/admin/bootstrap", {
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as AdminBootstrapPayload;
        setSettings(data.initialSettings);
        setCategories(data.initialCategories);
        setProducts(data.initialProducts);
        setVideos(data.initialVideos);
        setBranches(data.initialBranches);
        setMilestones(data.initialMilestones);
        setPolicies(data.initialPolicies);
        setInquiries(data.initialInquiries);
        setNotifications(data.initialNotifications ?? []);
        notify("Dashboard synced with database.");
      }
    } catch {
      notify("Failed to sync data.", "err");
    } finally {
      setSyncing(false);
    }
  }, [notify]);

  const markNotificationRead = async (id: number, isRead: boolean) => {
    const res = await adminFetch(`/api/admin/notifications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isRead }),
    });
    if (res.ok) {
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead } : n))
      );
    }
  };

  const markAllNotificationsRead = async () => {
    const res = await adminFetch("/api/admin/notifications", {
      method: "PATCH",
    });
    if (res.ok) {
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      notify("All notifications marked as read.");
    }
  };

  const clearReadNotifications = async () => {
    const res = await adminFetch("/api/admin/notifications", {
      method: "DELETE",
    });
    if (res.ok) {
      setNotifications((prev) => prev.filter((n) => !n.isRead));
      notify("Cleared read notifications.");
    }
  };

  const deleteNotification = async (id: number) => {
    const res = await adminFetch(`/api/admin/notifications/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }
  };

  const saveSettings = async (patch: Partial<AdminSettingsDTO>) => {
    setSavingSettings(true);
    try {
      const res = await adminFetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          notify("Session expired. Please sign in again.", "err");
        } else {
          notify(data?.error || "Failed to save settings", "err");
        }
        return;
      }
      setSettings(data.settings);
      notify("Changes saved and published live!");
      void refreshNotifications();
    } catch {
      notify("Network error while saving.", "err");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleLogout = async () => {
    if (onLogout) {
      await onLogout();
      return;
    }
    try {
      await adminFetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
    clearStoredAdminToken();
    window.location.replace("/admin/login");
  };

  // Inquiry breakdown counts
  const enquiryList = inquiries.filter((i) => i.type === "enquiry");
  const partnershipList = inquiries.filter((i) => i.type === "partnership");
  const investmentList = inquiries.filter((i) => i.type === "investment");

  const enquiryCount = enquiryList.length;
  const partnershipCount = partnershipList.length;
  const investmentCount = investmentList.length;

  const unreadEnquiries = enquiryList.filter((i) => i.status === "new").length;
  const unreadPartnerships = partnershipList.filter(
    (i) => i.status === "new"
  ).length;
  const unreadInvestments = investmentList.filter(
    (i) => i.status === "new"
  ).length;
  const unreadInquiries = unreadEnquiries + unreadPartnerships + unreadInvestments;
  const unreadNotifs = notifications.filter((n) => !n.isRead).length;
  const totalInq = Math.max(1, inquiries.length);

  const navGroups: Array<{ heading: string; items: SidebarNavItem[] }> = [
    {
      heading: "Dashboard",
      items: [
        {
          id: "overview",
          tab: "overview",
          label: "Overview",
          icon: LayoutDashboard,
        },
      ],
    },
    {
      heading: "Messages & Inbox",
      items: [
        {
          id: "inquiries-all",
          tab: "inquiries",
          inquiryFilter: "all",
          label: "Messages Inbox",
          icon: Inbox,
          badge: unreadInquiries,
          totalHint: inquiries.length,
        },
        {
          id: "inquiries-enquiry",
          tab: "inquiries",
          inquiryFilter: "enquiry",
          label: "Product Enquiries",
          icon: MessageSquare,
          badge: unreadEnquiries,
          totalHint: enquiryCount,
          subItem: true,
        },
        {
          id: "inquiries-partnership",
          tab: "inquiries",
          inquiryFilter: "partnership",
          label: "Partnerships",
          icon: Handshake,
          badge: unreadPartnerships,
          totalHint: partnershipCount,
          subItem: true,
        },
        {
          id: "inquiries-investment",
          tab: "inquiries",
          inquiryFilter: "investment",
          label: "Investments",
          icon: TrendingUp,
          badge: unreadInvestments,
          totalHint: investmentCount,
          subItem: true,
        },
        {
          id: "notifications",
          tab: "notifications",
          label: "Notifications",
          icon: Bell,
          badge: unreadNotifs,
        },
      ],
    },
    {
      heading: "Website Content",
      items: [
        { id: "brand", tab: "brand", label: "Brand, Logo & Badge", icon: Palette },
        { id: "homepage", tab: "homepage", label: "Homepage & Hero", icon: Home },
        {
          id: "products",
          tab: "products",
          label: "Categories & Products",
          icon: FlaskConical,
        },
        { id: "videos", tab: "videos", label: "Production Videos", icon: Film },
        { id: "media", tab: "media", label: "Media Library", icon: Images },
        { id: "about", tab: "about", label: "About Us Content", icon: Info },
        {
          id: "timeline",
          tab: "timeline",
          label: "Timeline Milestones",
          icon: Clock,
        },
        { id: "branches", tab: "branches", label: "Global Branches", icon: Globe },
        {
          id: "contact",
          tab: "contact",
          label: "Contact Page Setup",
          icon: Phone,
        },
        {
          id: "policies",
          tab: "policies",
          label: "Policies & Legal",
          icon: FileText,
        },
      ],
    },
    {
      heading: "Account",
      items: [
        {
          id: "security",
          tab: "security",
          label: "Admin Security",
          icon: ShieldCheck,
        },
      ],
    },
  ];

  const allNavItems = navGroups.flatMap((g) => g.items);

  const openInbox = useCallback(
    (filter: InquiryFilterKey = "all", messageId: number | null = null) => {
      setInquiryFilter(filter);
      setActiveInquiryId(messageId);
      setTab("inquiries");
      setSidebarOpen(false);
      setBellOpen(false);
      if (messageId !== null) {
        const target = inquiries.find((i) => i.id === messageId);
        if (target && target.status === "new") {
          setInquiries((prev) =>
            prev.map((i) => (i.id === messageId ? { ...i, status: "read" } : i))
          );
          void adminFetch(`/api/admin/inquiries/${messageId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: "read" }),
          }).then(() => refreshInquiries());
          return;
        }
      }
      void refreshInquiries();
    },
    [inquiries, refreshInquiries]
  );

  const navigateTab = useCallback(
    (
      next: AdminTabKey,
      opts?: {
        entityId?: number | null;
        notifType?: string;
        inquiryFilter?: InquiryFilterKey;
      }
    ) => {
      if (next === "inquiries") {
        let f: InquiryFilterKey = opts?.inquiryFilter ?? "all";
        if (!opts?.inquiryFilter && opts?.notifType) {
          if (opts.notifType === "partnership") f = "partnership";
          else if (opts.notifType === "investment") f = "investment";
          else if (opts.notifType === "inquiry") f = "enquiry";
        }
        openInbox(f, opts?.entityId ?? null);
        return;
      }
      const valid = allNavItems.some((n) => n.tab === next);
      setTab(valid ? next : "overview");
      setSidebarOpen(false);
      setBellOpen(false);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [openInbox]
  );

  // Global quick search results
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const hits: Array<{
      label: string;
      sub: string;
      tab: AdminTabKey;
      inquiryFilter?: InquiryFilterKey;
      entityId?: number;
    }> = [];

    for (const n of allNavItems) {
      if (n.label.toLowerCase().includes(q)) {
        hits.push({
          label: n.label,
          sub: "Admin Section",
          tab: n.tab,
          inquiryFilter: n.inquiryFilter,
        });
      }
    }
    for (const inq of inquiries) {
      if (
        inq.subject.toLowerCase().includes(q) ||
        inq.fullName.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.company.toLowerCase().includes(q) ||
        inq.type.toLowerCase().includes(q) ||
        inq.referenceCode.toLowerCase().includes(q)
      ) {
        hits.push({
          label: inq.subject,
          sub: `${inq.type.toUpperCase()} • ${inq.fullName}`,
          tab: "inquiries",
          inquiryFilter:
            inq.type === "partnership" || inq.type === "investment"
              ? inq.type
              : "enquiry",
          entityId: inq.id,
        });
      }
    }
    for (const p of products) {
      if (
        p.name.toLowerCase().includes(q) ||
        p.casNumber.toLowerCase().includes(q)
      ) {
        hits.push({
          label: p.name,
          sub: `Product • ${p.casNumber || p.purity}`,
          tab: "products",
        });
      }
    }
    for (const b of branches) {
      if (
        b.country.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q)
      ) {
        hits.push({
          label: `${b.country} — ${b.city}`,
          sub: "Branch",
          tab: "branches",
        });
      }
    }
    for (const pol of policies) {
      if (pol.title.toLowerCase().includes(q)) {
        hits.push({ label: pol.title, sub: "Policy", tab: "policies" });
      }
    }
    return hits.slice(0, 8);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, products, branches, policies, inquiries]);

  const headerTitle =
    tab === "inquiries"
      ? inquiryFilter === "investment"
        ? "Investments Inbox"
        : inquiryFilter === "partnership"
          ? "Partnerships Inbox"
          : inquiryFilter === "enquiry"
            ? "Product Enquiries Inbox"
            : "Messages Inbox"
      : allNavItems.find((n) => n.tab === tab)?.label ?? "Overview";

  return (
    <div className="flex min-h-dvh bg-[#f4f8fc]">
      {/* Toast */}
      {toast && (
        <div
          role="status"
          className={cn(
            "fixed top-5 right-5 z-[80] flex max-w-sm items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-xl",
            toast.type === "ok" ? "bg-emerald-600" : "bg-red-600"
          )}
        >
          {toast.type === "ok" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{tx(toast.msg)}</span>
        </div>
      )}

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0a1f44]/50 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "pt-safe pb-safe fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-sky-100 bg-white transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-18 items-center justify-between gap-3 border-b border-slate-100 px-5 sm:h-20">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-sky-100 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={settings.logoUrl || "/images/logo-mark.png"}
                alt={settings.companyName}
                className="h-8 w-8 object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display truncate text-sm font-extrabold text-[#0a1f44]">
                {settings.companyName}
              </p>
              <p className="text-[10px] font-bold tracking-wider text-[#0057d9] uppercase">
                {tx("CMS Admin Panel")}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label={tx("Close")}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="scroll-touch flex-1 space-y-4 overflow-y-auto p-3">
          {navGroups.map((group) => (
            <div key={group.heading}>
              <p className="mb-1.5 px-3 text-[10px] font-extrabold tracking-[0.14em] text-slate-400 uppercase">
                {tx(group.heading)}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    item.tab === "inquiries"
                      ? tab === "inquiries" &&
                        inquiryFilter === (item.inquiryFilter ?? "all")
                      : tab === item.tab;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        navigateTab(item.tab, {
                          inquiryFilter: item.inquiryFilter,
                        })
                      }
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl py-2.5 text-start font-semibold transition",
                        item.subItem ? "ps-8 pe-3 text-[13px]" : "px-3.5 text-sm",
                        active
                          ? "bg-[#0057d9] text-white shadow-sm"
                          : "text-slate-600 hover:bg-sky-50 hover:text-[#0a1f44]"
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon
                          className={cn(
                            "shrink-0",
                            item.subItem ? "h-3.5 w-3.5" : "h-4 w-4"
                          )}
                        />
                        <span className="truncate">{tx(item.label)}</span>
                      </span>
                      {item.badge && item.badge > 0 ? (
                        <span
                          className={cn(
                            "ms-2 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold",
                            active
                              ? "bg-white text-[#0057d9]"
                              : "bg-amber-400 text-[#0a1f44]"
                          )}
                        >
                          {item.badge > 99 ? "99+" : item.badge}
                        </span>
                      ) : item.totalHint !== undefined ? (
                        <span
                          className={cn(
                            "ms-2 shrink-0 text-[11px] font-bold",
                            active ? "text-white/80" : "text-slate-400"
                          )}
                        >
                          {item.totalHint}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="space-y-2 border-t border-slate-100 p-4">
          <div className="rounded-xl bg-slate-50 px-3 py-2">
            <p className="truncate text-xs font-bold text-[#0a1f44]">
              {adminDisplayName}
            </p>
            <p className="truncate text-[11px] text-slate-500">
              @{adminUsername}
            </p>
          </div>
          <Link
            href="/"
            target="_blank"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 py-2 text-xs font-bold text-[#0057d9] transition hover:bg-sky-100"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {tx("View Live Website")}
          </Link>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-bold text-slate-600 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-3.5 w-3.5" />
            {tx("Sign Out")}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="pt-safe sticky top-0 z-30 flex h-18 items-center justify-between gap-2 border-b border-sky-100 bg-white/95 px-3 backdrop-blur-md sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-[#0a1f44] lg:hidden"
              aria-label={tx("Open menu")}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display truncate text-base font-extrabold text-[#0a1f44] sm:text-xl">
                {tx(headerTitle)}
              </h1>
              <p className="hidden truncate text-xs text-slate-500 sm:block">
                {tab === "inquiries"
                  ? tx("Enquiries, Partnerships & Investments from Contact Us")
                  : `${tx("Manage live content for")} ${settings.companyName}`}
              </p>
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Global Quick Search (desktop) */}
            <div ref={searchRef} className="relative hidden md:block">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder={tx("Quick search...")}
                className="h-10 w-40 rounded-full border border-slate-200 bg-slate-50 pr-3 pl-8 text-xs text-[#0a1f44] transition focus:w-60 focus:border-[#0057d9] focus:bg-white focus:outline-none xl:w-52"
              />
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-sky-100 bg-white p-1.5 shadow-xl">
                  {searchResults.length === 0 ? (
                    <p className="px-3 py-4 text-center text-xs text-slate-500">
                      {tx("No matching items")}
                    </p>
                  ) : (
                    searchResults.map((hit, idx) => (
                      <button
                        key={`${hit.tab}-${idx}`}
                        type="button"
                        onClick={() => {
                          navigateTab(hit.tab, {
                            inquiryFilter: hit.inquiryFilter,
                            entityId: hit.entityId,
                          });
                          setSearchQuery("");
                          setSearchFocused(false);
                        }}
                        className="flex w-full flex-col rounded-xl px-3 py-2 text-start transition hover:bg-sky-50"
                      >
                        <span className="truncate text-xs font-bold text-[#0a1f44]">
                          {hit.label}
                        </span>
                        <span className="truncate text-[10px] text-slate-500">
                          {tx(hit.sub)}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Refresh */}
            <button
              type="button"
              onClick={() => void syncAll()}
              title={tx("Refresh data")}
              aria-label={tx("Refresh data")}
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-sky-300 hover:text-[#0057d9] sm:inline-flex"
            >
              <RefreshCw className={cn("h-4 w-4", syncing && "animate-spin")} />
            </button>

            {/* Language Switcher */}
            <LanguageSwitcher
              variant="compact"
              align={dir === "rtl" ? "left" : "right"}
            />

            {/* Download App */}
            <InstallAppButton variant="compact" className="hidden sm:inline-flex" />

            {/* Direct Messages Inbox Icon Button (mobile & desktop) */}
            <button
              type="button"
              onClick={() => openInbox("all", null)}
              title={tx("Messages Inbox")}
              aria-label={tx("Messages Inbox")}
              className={cn(
                "relative flex h-10 w-10 items-center justify-center rounded-full border bg-white transition",
                tab === "inquiries"
                  ? "border-[#0057d9] bg-sky-50 text-[#0057d9]"
                  : "border-slate-200 text-[#0a1f44] hover:border-sky-300 hover:bg-sky-50"
              )}
            >
              <Mail className="h-4 w-4" />
              {unreadInquiries > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-extrabold text-white ring-2 ring-white">
                  {unreadInquiries > 9 ? "9+" : unreadInquiries}
                </span>
              )}
            </button>

            {/* Notification Bell Icon & Dropdown */}
            <div ref={bellRef} className="relative">
              <button
                type="button"
                onClick={() => setBellOpen((o) => !o)}
                aria-label={tx("Notifications")}
                aria-expanded={bellOpen}
                className={cn(
                  "relative flex h-10 w-10 items-center justify-center rounded-full border bg-white transition",
                  bellOpen
                    ? "border-[#0057d9] bg-sky-50 text-[#0057d9]"
                    : "border-slate-200 text-[#0a1f44] hover:border-sky-300 hover:bg-sky-50"
                )}
              >
                <Bell className="h-4 w-4" />
                {unreadNotifs > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-extrabold text-white ring-2 ring-white">
                    {unreadNotifs > 9 ? "9+" : unreadNotifs}
                  </span>
                )}
              </button>

              {bellOpen && (
                <div
                  className={cn(
                    "absolute z-50 mt-2 w-[calc(100vw-1.5rem)] max-w-sm overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-[0_24px_60px_-18px_rgba(10,31,68,0.28)]",
                    dir === "rtl" ? "left-0" : "right-0"
                  )}
                >
                  <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                    <div>
                      <p className="font-display text-sm font-extrabold text-[#0a1f44]">
                        {tx("Notifications")}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {unreadNotifs} {tx("unread")}
                      </p>
                    </div>
                    {unreadNotifs > 0 && (
                      <button
                        type="button"
                        onClick={() => void markAllNotificationsRead()}
                        className="inline-flex items-center gap-1 rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-[#0057d9] hover:bg-sky-100"
                      >
                        <CheckCheck className="h-3.5 w-3.5" />
                        {tx("Mark all read")}
                      </button>
                    )}
                  </div>

                  <div className="scroll-touch max-h-80 divide-y divide-slate-100 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-xs text-slate-500">
                        <Bell className="mx-auto mb-2 h-6 w-6 text-slate-300" />
                        {tx("You're all caught up!")}
                      </div>
                    ) : (
                      notifications.slice(0, 8).map((n) => (
                        <div
                          key={n.id}
                          className={cn(
                            "flex items-start gap-2.5 px-4 py-3 transition hover:bg-slate-50",
                            !n.isRead && "bg-sky-50/60"
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              if (!n.isRead)
                                void markNotificationRead(n.id, true);
                              navigateTab(n.linkTab as AdminTabKey, {
                                entityId: n.entityId,
                                notifType: n.type,
                              });
                            }}
                            className="flex min-w-0 flex-1 items-start gap-2.5 text-start"
                          >
                            <span
                              className={cn(
                                "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                                notificationTone(n.type)
                              )}
                            >
                              <NotificationTypeIcon
                                type={n.type}
                                className="h-3.5 w-3.5"
                              />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-1 text-xs font-bold text-[#0a1f44]">
                                {tx(n.title)}
                              </p>
                              <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500">
                                {tx(n.message)}
                              </p>
                              <p className="mt-1 text-[10px] text-slate-400">
                                {formatRelativeTime(n.createdAt)}
                              </p>
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteNotification(n.id)}
                            aria-label={tx("Delete")}
                            className="mt-0.5 shrink-0 rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="border-t border-slate-100 p-2">
                    <button
                      type="button"
                      onClick={() => navigateTab("notifications")}
                      className="w-full rounded-xl bg-slate-50 py-2 text-center text-xs font-bold text-[#0057d9] transition hover:bg-sky-50"
                    >
                      {tx("View all notifications")}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/"
              className="hidden h-10 items-center gap-1.5 rounded-full border border-sky-200 bg-white px-4 text-xs font-bold text-[#0057d9] transition hover:bg-sky-50 xl:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {tx("Preview Site")}
            </Link>
          </div>
        </header>

        <main className="pb-safe mx-auto w-full max-w-6xl flex-1 p-3.5 sm:p-6 lg:p-8">
          {tab === "overview" && (
            <div className="space-y-6 sm:space-y-8">
              {/* Prominent Contact Messages Hub (Enquiries, Partnerships, Investments) */}
              <section className="rounded-3xl border border-sky-200/80 bg-gradient-to-br from-white via-[#f5faff] to-[#eef8fc] p-5 shadow-xs sm:p-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0057d9] to-[#0095ff] text-white shadow-sm">
                      <Inbox className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-lg font-extrabold text-[#0a1f44]">
                          {tx("Contact Messages Inbox")}
                        </h2>
                        {unreadInquiries > 0 && (
                          <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold text-[#0a1f44]">
                            {unreadInquiries} {tx("new")}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">
                        {tx(
                          "All messages received from your Contact Us page — Enquiries, Partnerships & Investments."
                        )}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openInbox("all", null)}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0057d9] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#0047b3]"
                  >
                    {tx("Open All Messages")} ({inquiries.length})
                    <ArrowRight className="rtl-flip h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                  {[
                    {
                      key: "enquiry" as const,
                      title: "Product Enquiries",
                      desc: "Quotes, samples & COA/SDS requests",
                      total: enquiryCount,
                      unread: unreadEnquiries,
                      latest: enquiryList[0],
                      icon: MessageSquare,
                      iconCls: "bg-sky-50 text-[#0057d9]",
                      borderCls: "hover:border-sky-300",
                    },
                    {
                      key: "partnership" as const,
                      title: "Partnerships",
                      desc: "Distribution, toll blending & joint R&D",
                      total: partnershipCount,
                      unread: unreadPartnerships,
                      latest: partnershipList[0],
                      icon: Handshake,
                      iconCls: "bg-indigo-50 text-indigo-600",
                      borderCls: "hover:border-indigo-300",
                    },
                    {
                      key: "investment" as const,
                      title: "Investments",
                      desc: "Capital, equity & investor relations",
                      total: investmentCount,
                      unread: unreadInvestments,
                      latest: investmentList[0],
                      icon: TrendingUp,
                      iconCls: "bg-emerald-50 text-emerald-600",
                      borderCls: "hover:border-emerald-300",
                    },
                  ].map((box) => {
                    const Icon = box.icon;
                    return (
                      <button
                        key={box.key}
                        type="button"
                        onClick={() => openInbox(box.key, null)}
                        className={cn(
                          "group flex flex-col rounded-2xl border border-sky-100 bg-white p-4 text-start shadow-2xs transition hover:-translate-y-0.5 hover:shadow-sm",
                          box.borderCls
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={cn(
                              "flex h-9 w-9 items-center justify-center rounded-xl",
                              box.iconCls
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="flex items-center gap-1.5">
                            {box.unread > 0 && (
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                                {box.unread} {tx("new")}
                              </span>
                            )}
                            <span className="font-display text-2xl font-extrabold text-[#0a1f44]">
                              {box.total}
                            </span>
                          </div>
                        </div>
                        <p className="font-display mt-3 text-sm font-extrabold text-[#0a1f44]">
                          {tx(box.title)}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {tx(box.desc)}
                        </p>
                        <div className="mt-3 w-full border-t border-slate-100 pt-2.5 text-[11px]">
                          {box.latest ? (
                            <p className="truncate text-slate-600">
                              <span className="font-bold text-[#0a1f44]">
                                {tx("Latest")}:
                              </span>{" "}
                              {box.latest.subject}
                            </p>
                          ) : (
                            <p className="text-slate-400">
                              {tx("No messages yet")}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* KPI Grid */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
                {[
                  {
                    label: "Total Messages",
                    value: inquiries.length,
                    onClick: () => openInbox("all"),
                    accent: unreadInquiries > 0,
                  },
                  {
                    label: "Products",
                    value: products.length,
                    onClick: () => setTab("products"),
                  },
                  {
                    label: "Categories",
                    value: categories.length,
                    onClick: () => setTab("products"),
                  },
                  {
                    label: "Videos",
                    value: videos.length,
                    onClick: () => setTab("videos"),
                  },
                  {
                    label: "Branches",
                    value: branches.length,
                    onClick: () => setTab("branches"),
                  },
                  {
                    label: "Policies",
                    value: policies.length,
                    onClick: () => setTab("policies"),
                  },
                ].map((card) => (
                  <button
                    key={card.label}
                    type="button"
                    onClick={card.onClick}
                    className={cn(
                      "rounded-3xl border bg-white p-4 text-start shadow-xs transition hover:-translate-y-0.5 hover:border-sky-300 sm:p-5",
                      card.accent
                        ? "border-amber-300 bg-amber-50/40"
                        : "border-sky-100"
                    )}
                  >
                    <p className="text-[11px] font-bold text-slate-500 uppercase">
                      {tx(card.label)}
                    </p>
                    <p
                      className={cn(
                        "font-display mt-1.5 text-2xl font-extrabold sm:text-3xl",
                        card.accent ? "text-amber-600" : "text-[#0057d9]"
                      )}
                    >
                      {card.value}
                    </p>
                  </button>
                ))}
              </div>

              {/* Quick Shortcuts + Inquiry Breakdown */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-xs sm:p-6 lg:col-span-7">
                  <h2 className="font-display text-lg font-extrabold text-[#0a1f44]">
                    {tx("Quick Edit Shortcuts")}
                  </h2>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[
                      {
                        key: "inquiries" as const,
                        icon: Inbox,
                        title: "Messages Inbox",
                        sub: "Enquiries & investors",
                      },
                      {
                        key: "brand" as const,
                        icon: Palette,
                        title: "Name & Logo",
                        sub: "Brand & seal",
                      },
                      {
                        key: "homepage" as const,
                        icon: Home,
                        title: "Hero & Video",
                        sub: "Headlines & reel",
                      },
                      {
                        key: "products" as const,
                        icon: FlaskConical,
                        title: "Chemical Items",
                        sub: "Manage catalog",
                      },
                      {
                        key: "media" as const,
                        icon: Images,
                        title: "Media Library",
                        sub: "Uploads & assets",
                      },
                      {
                        key: "branches" as const,
                        icon: Globe,
                        title: "Branches",
                        sub: "US, CA, JP",
                      },
                    ].map((s) => {
                      const Icon = s.icon;
                      return (
                        <button
                          key={s.key}
                          type="button"
                          onClick={() => navigateTab(s.key)}
                          className="rounded-2xl border border-sky-100 bg-sky-50/60 p-3.5 text-start transition hover:bg-sky-100/70 sm:p-4"
                        >
                          <Icon className="h-5 w-5 text-[#0057d9]" />
                          <p className="mt-2 text-xs font-bold text-[#0a1f44] sm:text-sm">
                            {tx(s.title)}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {tx(s.sub)}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-extrabold text-[#0a1f44]">
                      {tx("Inquiry Breakdown")}
                    </h2>
                    <span className="text-xs font-bold text-slate-500">
                      {inquiries.length} {tx("total")}
                    </span>
                  </div>
                  <div className="mt-5 space-y-3.5">
                    {[
                      {
                        key: "enquiry" as const,
                        label: "Product Enquiries",
                        count: enquiryCount,
                        color: "bg-[#0057d9]",
                      },
                      {
                        key: "partnership" as const,
                        label: "Partnerships",
                        count: partnershipCount,
                        color: "bg-indigo-500",
                      },
                      {
                        key: "investment" as const,
                        label: "Investments",
                        count: investmentCount,
                        color: "bg-emerald-500",
                      },
                    ].map((row) => (
                      <button
                        key={row.label}
                        type="button"
                        onClick={() => openInbox(row.key)}
                        className="block w-full rounded-xl p-1 text-start transition hover:bg-slate-50"
                      >
                        <div className="mb-1 flex items-center justify-between text-xs font-semibold">
                          <span className="text-slate-700 hover:text-[#0057d9]">
                            {tx(row.label)}
                          </span>
                          <span className="font-bold text-[#0a1f44]">
                            {row.count}
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all",
                              row.color
                            )}
                            style={{
                              width: `${
                                inquiries.length === 0
                                  ? 0
                                  : Math.round((row.count / totalInq) * 100)
                              }%`,
                            }}
                          />
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* System Status Pills */}
                  <div className="mt-6 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 text-[11px]">
                    <div className="flex items-center gap-1.5 rounded-xl bg-emerald-50 px-2.5 py-2 font-semibold text-emerald-800">
                      <Database className="h-3.5 w-3.5 shrink-0" />
                      {tx("Database Online")}
                    </div>
                    <div className="flex items-center gap-1.5 rounded-xl bg-sky-50 px-2.5 py-2 font-semibold text-[#0057d9]">
                      <Smartphone className="h-3.5 w-3.5 shrink-0" />
                      {tx("PWA Installable")}
                    </div>
                    <div className="flex items-center gap-1.5 rounded-xl bg-indigo-50 px-2.5 py-2 font-semibold text-indigo-700">
                      <Languages className="h-3.5 w-3.5 shrink-0" />
                      {tx("8 Languages Live")}
                    </div>
                    <div className="flex items-center gap-1.5 rounded-xl bg-amber-50 px-2.5 py-2 font-semibold text-amber-800">
                      <Award className="h-3.5 w-3.5 shrink-0" />
                      {tx("Cert. Active")}
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Messages + Recent Notifications */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-xs sm:p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-extrabold text-[#0a1f44]">
                      {tx("Recent Messages")}
                    </h2>
                    <button
                      type="button"
                      onClick={() => openInbox("all")}
                      className="text-xs font-bold text-[#0057d9] hover:underline"
                    >
                      {tx("View all")}
                    </button>
                  </div>
                  {inquiries.length === 0 ? (
                    <p className="mt-6 text-sm text-slate-500">
                      {tx("No messages submitted yet.")}
                    </p>
                  ) : (
                    <div className="mt-4 divide-y divide-slate-100">
                      {inquiries.slice(0, 4).map((inq) => (
                        <button
                          key={inq.id}
                          type="button"
                          onClick={() => openInbox("all", inq.id)}
                          className="block w-full rounded-lg px-1 py-3 text-start transition hover:bg-sky-50/50"
                        >
                          <div className="flex items-center justify-between text-[11px]">
                            <span
                              className={cn(
                                "font-bold uppercase",
                                inq.type === "investment"
                                  ? "text-emerald-600"
                                  : inq.type === "partnership"
                                    ? "text-indigo-600"
                                    : "text-[#0057d9]"
                              )}
                            >
                              {tx(inq.type)} • {tx(inq.status)}
                            </span>
                            <span className="text-slate-400">
                              {formatDate(inq.createdAt)}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-sm font-bold text-[#0a1f44]">
                            {inq.status === "new" && (
                              <span className="me-1.5 inline-block h-2 w-2 rounded-full bg-amber-500" />
                            )}
                            {inq.subject}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {inq.fullName}
                            {inq.company ? ` (${inq.company})` : ""} •{" "}
                            {inq.email}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-xs sm:p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-extrabold text-[#0a1f44]">
                      {tx("Recent Activity & Alerts")}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab("notifications")}
                      className="text-xs font-bold text-[#0057d9] hover:underline"
                    >
                      {tx("View all")}
                    </button>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="mt-6 text-sm text-slate-500">
                      {tx("No recent notifications.")}
                    </p>
                  ) : (
                    <div className="mt-4 divide-y divide-slate-100">
                      {notifications.slice(0, 4).map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            if (!n.isRead) void markNotificationRead(n.id, true);
                            navigateTab(n.linkTab as AdminTabKey, {
                              entityId: n.entityId,
                              notifType: n.type,
                            });
                          }}
                          className="flex w-full items-start gap-3 py-3 text-start transition hover:bg-sky-50/40"
                        >
                          <span
                            className={cn(
                              "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                              notificationTone(n.type)
                            )}
                          >
                            <NotificationTypeIcon
                              type={n.type}
                              className="h-3.5 w-3.5"
                            />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-bold text-[#0a1f44]">
                              {!n.isRead && (
                                <span className="me-1.5 inline-block h-2 w-2 rounded-full bg-[#0057d9]" />
                              )}
                              {tx(n.title)}
                            </p>
                            <p className="mt-0.5 truncate text-[11px] text-slate-500">
                              {tx(n.message)}
                            </p>
                            <p className="mt-0.5 text-[10px] text-slate-400">
                              {formatRelativeTime(n.createdAt)}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === "inquiries" && (
            <AdminMessagesTab
              inquiries={inquiries}
              setInquiries={setInquiries}
              filter={inquiryFilter}
              onFilterChange={setInquiryFilter}
              activeId={activeInquiryId}
              onSelectId={setActiveInquiryId}
              onRefresh={refreshInquiries}
              onNotify={notify}
            />
          )}

          {tab === "brand" && (
            <BrandSettingsTab
              settings={settings}
              onSave={saveSettings}
              saving={savingSettings}
            />
          )}

          {tab === "homepage" && (
            <HomepageSettingsTab
              settings={settings}
              onSave={saveSettings}
              saving={savingSettings}
            />
          )}

          {tab === "products" && (
            <ProductsTab
              categories={categories}
              setCategories={setCategories}
              products={products}
              setProducts={setProducts}
              onNotify={notify}
            />
          )}

          {tab === "videos" && (
            <VideosTab videos={videos} setVideos={setVideos} onNotify={notify} />
          )}

          {tab === "media" && <MediaLibraryTab onNotify={notify} />}

          {tab === "about" && (
            <AboutSettingsTab
              settings={settings}
              onSave={saveSettings}
              saving={savingSettings}
            />
          )}

          {tab === "timeline" && (
            <MilestonesTab
              milestones={milestones}
              setMilestones={setMilestones}
              onNotify={notify}
            />
          )}

          {tab === "branches" && (
            <BranchesTab
              branches={branches}
              setBranches={setBranches}
              onNotify={notify}
            />
          )}

          {tab === "contact" && (
            <ContactSettingsTab
              settings={settings}
              onSave={saveSettings}
              saving={savingSettings}
              onOpenInbox={() => openInbox("all")}
              totalMessages={inquiries.length}
              unreadMessages={unreadInquiries}
            />
          )}

          {tab === "policies" && (
            <PoliciesTab
              policies={policies}
              setPolicies={setPolicies}
              onNotify={notify}
            />
          )}

          {tab === "notifications" && (
            <NotificationsTab
              notifications={notifications}
              onMarkRead={markNotificationRead}
              onMarkAllRead={markAllNotificationsRead}
              onClearRead={clearReadNotifications}
              onDelete={deleteNotification}
              onNavigate={navigateTab}
              onRefresh={refreshNotifications}
            />
          )}

          {tab === "security" && (
            <SecurityTab currentUsername={adminUsername} onNotify={notify} />
          )}
        </main>
      </div>
    </div>
  );
}
