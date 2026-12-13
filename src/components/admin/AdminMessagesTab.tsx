"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Inbox,
  MessageSquare,
  Handshake,
  TrendingUp,
  Search,
  Download,
  RefreshCw,
  CheckCheck,
  CheckCircle2,
  Trash2,
  Mail,
  Phone,
  Building2,
  Globe,
  Save,
  Loader2,
  X,
  Copy,
  Check,
  ExternalLink,
  Tag,
  Eye,
} from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import { useLanguage } from "@/components/LanguageProvider";
import { cn, formatDate, formatRelativeTime } from "@/lib/utils";
import {
  type AdminInquiryDTO,
  type InquiryFilterKey,
  inputCls,
  labelCls,
  btnPrimaryCls,
  btnSecondaryCls,
} from "./admin-types";

interface AdminMessagesTabProps {
  inquiries: AdminInquiryDTO[];
  setInquiries: (v: AdminInquiryDTO[]) => void;
  filter: InquiryFilterKey;
  onFilterChange: (f: InquiryFilterKey) => void;
  activeId: number | null;
  onSelectId: (id: number | null) => void;
  onRefresh: () => Promise<void>;
  onNotify: (msg: string, type?: "ok" | "err") => void;
}

function getTypeMeta(type: string) {
  if (type === "partnership") {
    return {
      label: "Partnership",
      plural: "Partnerships",
      interestLabel: "Partnership Focus",
      icon: Handshake,
      badgeCls: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
      iconWrapCls: "bg-indigo-50 text-indigo-600",
      activeCardCls:
        "border-indigo-500 bg-gradient-to-br from-indigo-600 to-indigo-500 text-white shadow-[0_16px_32px_-14px_rgba(79,70,229,0.5)]",
      accentBarCls: "bg-indigo-500",
    };
  }
  if (type === "investment") {
    return {
      label: "Investment",
      plural: "Investments",
      interestLabel: "Investment Scope / Ticket",
      icon: TrendingUp,
      badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
      iconWrapCls: "bg-emerald-50 text-emerald-600",
      activeCardCls:
        "border-emerald-500 bg-gradient-to-br from-emerald-600 to-teal-500 text-white shadow-[0_16px_32px_-14px_rgba(5,150,105,0.5)]",
      accentBarCls: "bg-emerald-500",
    };
  }
  return {
    label: "Product Enquiry",
    plural: "Product Enquiries",
    interestLabel: "Chemical / Product of Interest",
    icon: MessageSquare,
    badgeCls: "bg-sky-50 text-[#0057d9] border-sky-200/80",
    iconWrapCls: "bg-sky-50 text-[#0057d9]",
    activeCardCls:
      "border-[#0057d9] bg-gradient-to-br from-[#0057d9] to-[#0095ff] text-white shadow-[0_16px_32px_-14px_rgba(0,87,217,0.5)]",
    accentBarCls: "bg-[#0057d9]",
  };
}

function getStatusBadge(status: string): string {
  switch (status) {
    case "new":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "replied":
      return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "archived":
      return "bg-slate-100 text-slate-500 border-slate-200";
    default:
      return "bg-sky-50 text-sky-700 border-sky-200";
  }
}

export function AdminMessagesTab({
  inquiries,
  setInquiries,
  filter,
  onFilterChange,
  activeId,
  onSelectId,
  onRefresh,
  onNotify,
}: AdminMessagesTabProps) {
  const { tx } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [notesDrafts, setNotesDrafts] = useState<Record<number, string>>({});
  const [savingNotes, setSavingNotes] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const active =
    activeId !== null ? inquiries.find((i) => i.id === activeId) ?? null : null;

  const currentNotes = active
    ? notesDrafts[active.id] ?? active.adminNotes ?? ""
    : "";

  const counts = {
    all: inquiries.length,
    allNew: inquiries.filter((i) => i.status === "new").length,
    enquiry: inquiries.filter((i) => i.type === "enquiry").length,
    enquiryNew: inquiries.filter((i) => i.type === "enquiry" && i.status === "new")
      .length,
    partnership: inquiries.filter((i) => i.type === "partnership").length,
    partnershipNew: inquiries.filter(
      (i) => i.type === "partnership" && i.status === "new"
    ).length,
    investment: inquiries.filter((i) => i.type === "investment").length,
    investmentNew: inquiries.filter(
      (i) => i.type === "investment" && i.status === "new"
    ).length,
  };

  const visible = inquiries.filter((i) => {
    if (filter !== "all" && i.type !== filter) return false;
    if (statusFilter !== "all" && i.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      i.subject.toLowerCase().includes(q) ||
      i.fullName.toLowerCase().includes(q) ||
      i.email.toLowerCase().includes(q) ||
      i.company.toLowerCase().includes(q) ||
      i.country.toLowerCase().includes(q) ||
      i.productInterest.toLowerCase().includes(q) ||
      i.referenceCode.toLowerCase().includes(q) ||
      i.message.toLowerCase().includes(q)
    );
  });

  const visibleUnreadCount = visible.filter((i) => i.status === "new").length;

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await onRefresh();
      onNotify("Inbox refreshed.");
    } finally {
      setRefreshing(false);
    }
  };

  const updateStatus = async (id: number, status: string, silent = false) => {
    const res = await adminFetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = await res.json();
      setInquiries(
        inquiries.map((i) =>
          i.id === id ? { ...i, status: updated.status } : i
        )
      );
      if (!silent) onNotify(`Marked as ${status}.`);
    } else if (!silent) {
      onNotify("Failed to update message status.", "err");
    }
  };

  const markVisibleRead = async () => {
    const res = await adminFetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "mark_all_read", type: filter }),
    });
    if (res.ok) {
      setInquiries(
        inquiries.map((i) => {
          if (i.status !== "new") return i;
          if (filter !== "all" && i.type !== filter) return i;
          return { ...i, status: "read" };
        })
      );
      onNotify("Messages marked as read.");
    }
  };

  const openMessage = (inq: AdminInquiryDTO) => {
    onSelectId(inq.id);
    if (inq.status === "new") {
      void updateStatus(inq.id, "read", true);
    }
  };

  const saveNotes = async () => {
    if (!active) return;
    setSavingNotes(true);
    try {
      const res = await adminFetch(`/api/admin/inquiries/${active.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminNotes: currentNotes }),
      });
      if (res.ok) {
        setInquiries(
          inquiries.map((i) =>
            i.id === active.id ? { ...i, adminNotes: currentNotes } : i
          )
        );
        onNotify("Internal notes saved.");
      } else {
        onNotify("Failed to save notes.", "err");
      }
    } finally {
      setSavingNotes(false);
    }
  };

  const remove = async (id: number) => {
    if (!confirm(tx("Delete this message permanently?"))) return;
    const res = await adminFetch(`/api/admin/inquiries/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setInquiries(inquiries.filter((i) => i.id !== id));
      if (activeId === id) onSelectId(null);
      onNotify("Message deleted.");
    } else {
      onNotify("Failed to delete message.", "err");
    }
  };

  const copyValue = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      onNotify("Copied to clipboard.");
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify(val);
    }
  };

  const exportCsv = () => {
    const headers = [
      "Reference",
      "Type",
      "Status",
      "Name",
      "Email",
      "Phone",
      "Company",
      "Country",
      "Interest",
      "Subject",
      "Message",
      "Admin Notes",
      "Date",
    ];
    const esc = (v: string) => `"${(v ?? "").replace(/"/g, '""')}"`;
    const rows = visible.map((i) =>
      [
        i.referenceCode,
        i.type,
        i.status,
        i.fullName,
        i.email,
        i.phone,
        i.company,
        i.country,
        i.productInterest,
        i.subject,
        i.message,
        i.adminNotes ?? "",
        i.createdAt,
      ]
        .map(esc)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `contact-messages-${filter}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(`Exported ${visible.length} messages to CSV.`);
  };

  const channelCards: Array<{
    key: InquiryFilterKey;
    title: string;
    subtitle: string;
    total: number;
    unread: number;
    icon: React.ComponentType<{ className?: string }>;
    iconCls: string;
    activeCls: string;
  }> = [
    {
      key: "all",
      title: "All Messages",
      subtitle: "Every Contact Us submission",
      total: counts.all,
      unread: counts.allNew,
      icon: Inbox,
      iconCls: "bg-slate-100 text-[#0a1f44]",
      activeCls:
        "border-[#0a1f44] bg-gradient-to-br from-[#0a1f44] to-[#16366b] text-white shadow-[0_16px_32px_-14px_rgba(10,31,68,0.45)]",
    },
    {
      key: "enquiry",
      title: "Product Enquiries",
      subtitle: "Quotes, samples & COA/SDS",
      total: counts.enquiry,
      unread: counts.enquiryNew,
      icon: MessageSquare,
      iconCls: "bg-sky-50 text-[#0057d9]",
      activeCls:
        "border-[#0057d9] bg-gradient-to-br from-[#0057d9] to-[#0095ff] text-white shadow-[0_16px_32px_-14px_rgba(0,87,217,0.5)]",
    },
    {
      key: "partnership",
      title: "Partnerships",
      subtitle: "Distributors & joint R&D",
      total: counts.partnership,
      unread: counts.partnershipNew,
      icon: Handshake,
      iconCls: "bg-indigo-50 text-indigo-600",
      activeCls:
        "border-indigo-500 bg-gradient-to-br from-indigo-600 to-indigo-500 text-white shadow-[0_16px_32px_-14px_rgba(79,70,229,0.5)]",
    },
    {
      key: "investment",
      title: "Investments",
      subtitle: "Capital, equity & investor desk",
      total: counts.investment,
      unread: counts.investmentNew,
      icon: TrendingUp,
      iconCls: "bg-emerald-50 text-emerald-600",
      activeCls:
        "border-emerald-500 bg-gradient-to-br from-emerald-600 to-teal-500 text-white shadow-[0_16px_32px_-14px_rgba(5,150,105,0.5)]",
    },
  ];

  const activeChannel =
    channelCards.find((c) => c.key === filter) ?? channelCards[0];

  return (
    <div className="space-y-6">
      {/* 4 Channel Selector Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {channelCards.map((card) => {
          const Icon = card.icon;
          const isSelected = filter === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => onFilterChange(card.key)}
              className={cn(
                "relative flex flex-col rounded-3xl border p-4 text-start transition duration-200 sm:p-5",
                isSelected
                  ? card.activeCls
                  : "border-sky-100 bg-white text-[#0a1f44] shadow-xs hover:-translate-y-0.5 hover:border-sky-300"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-2xl",
                    isSelected ? "bg-white/20 text-white" : card.iconCls
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                {card.unread > 0 && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-extrabold",
                      isSelected
                        ? "bg-amber-300 text-[#0a1f44]"
                        : "bg-amber-400 text-[#0a1f44]"
                    )}
                  >
                    {card.unread} {tx("new")}
                  </span>
                )}
              </div>
              <p className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">
                {card.total}
              </p>
              <p className="font-display mt-0.5 text-xs font-extrabold sm:text-sm">
                {tx(card.title)}
              </p>
              <p
                className={cn(
                  "mt-0.5 hidden text-[11px] sm:block",
                  isSelected ? "text-white/80" : "text-slate-500"
                )}
              >
                {tx(card.subtitle)}
              </p>
            </button>
          );
        })}
      </div>

      {/* Messages Panel */}
      <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#0a1f44] sm:text-xl">
              {tx(activeChannel.title)} ({visible.length})
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {tx(
                "Messages submitted from the public Contact Us page — auto-synced in real time."
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleRefresh()}
              className={btnSecondaryCls}
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", refreshing && "animate-spin")}
              />
              {tx("Refresh")}
            </button>
            {visibleUnreadCount > 0 && (
              <button
                type="button"
                onClick={() => void markVisibleRead()}
                className={btnSecondaryCls}
              >
                <CheckCheck className="h-3.5 w-3.5 text-emerald-600" />
                {tx("Mark all read")}
              </button>
            )}
            <button
              type="button"
              onClick={exportCsv}
              disabled={visible.length === 0}
              className={btnSecondaryCls}
            >
              <Download className="h-3.5 w-3.5" />
              {tx("Export CSV")}
            </button>
          </div>
        </div>

        {/* Search & Status Filter */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tx(
                "Search sender, email, company, country, ref, subject..."
              )}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:outline-none"
            />
          </div>
          <div className="scroll-touch flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {(
              [
                { key: "all", label: "All Statuses" },
                { key: "new", label: "New" },
                { key: "read", label: "Read" },
                { key: "replied", label: "Replied" },
                { key: "archived", label: "Archived" },
              ] as const
            ).map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setStatusFilter(s.key)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition",
                  statusFilter === s.key
                    ? "bg-[#0a1f44] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                )}
              >
                {tx(s.label)}
              </button>
            ))}
          </div>
        </div>

        {/* Message List */}
        {visible.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-sky-200 bg-[#f8fbff] p-10 text-center">
            <Inbox className="mx-auto h-10 w-10 text-sky-300" />
            <p className="font-display mt-3 text-base font-extrabold text-[#0a1f44]">
              {tx("No messages found here yet")}
            </p>
            <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-500">
              {tx(
                "When a visitor submits an enquiry, partnership request, or investment message on your Contact Us page, it will appear right here and trigger a notification bell alert."
              )}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {(filter !== "all" || statusFilter !== "all" || search) && (
                <button
                  type="button"
                  onClick={() => {
                    onFilterChange("all");
                    setStatusFilter("all");
                    setSearch("");
                  }}
                  className={btnSecondaryCls}
                >
                  {tx("Clear Filters")}
                </button>
              )}
              <Link
                href={
                  filter === "all" ? "/contact" : `/contact?type=${filter}`
                }
                target="_blank"
                className={btnPrimaryCls}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {tx("Open Contact Page")}
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {visible.map((inq) => {
              const meta = getTypeMeta(inq.type);
              const TypeIcon = meta.icon;
              const isUnread = inq.status === "new";
              return (
                <div
                  key={inq.id}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border p-4 transition sm:p-5",
                    isUnread
                      ? "border-sky-200 bg-sky-50/50 shadow-xs hover:border-sky-300"
                      : "border-slate-100 bg-white hover:border-sky-200 hover:bg-slate-50/50"
                  )}
                >
                  <span
                    className={cn(
                      "absolute inset-y-0 left-0 w-1",
                      meta.accentBarCls,
                      !isUnread && "opacity-35"
                    )}
                  />
                  <div className="flex flex-col gap-3 ps-2 sm:flex-row sm:items-start sm:justify-between">
                    <button
                      type="button"
                      onClick={() => openMessage(inq)}
                      className="min-w-0 flex-1 text-start"
                    >
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        {isUnread && (
                          <span
                            className="h-2 w-2 rounded-full bg-amber-500"
                            title={tx("Unread")}
                          />
                        )}
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase",
                            meta.badgeCls
                          )}
                        >
                          <TypeIcon className="h-3 w-3" />
                          {tx(meta.label)}
                        </span>
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase",
                            getStatusBadge(inq.status)
                          )}
                        >
                          {tx(inq.status)}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {inq.referenceCode}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          • {formatRelativeTime(inq.createdAt)} (
                          {formatDate(inq.createdAt)})
                        </span>
                      </div>

                      <p className="font-display mt-2 text-sm font-extrabold text-[#0a1f44] group-hover:text-[#0057d9] sm:text-base">
                        {inq.subject}
                      </p>

                      <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600">
                        <span className="font-semibold text-[#0a1f44]">
                          {inq.fullName}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="break-all">{inq.email}</span>
                        {inq.company && (
                          <>
                            <span className="text-slate-400">•</span>
                            <span>{inq.company}</span>
                          </>
                        )}
                        {inq.country && (
                          <>
                            <span className="text-slate-400">•</span>
                            <span>{inq.country}</span>
                          </>
                        )}
                      </p>

                      {inq.productInterest && (
                        <p className="mt-1.5 inline-flex items-center gap-1 rounded-lg bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80">
                          <Tag className="h-3 w-3 text-[#0095ff]" />
                          <span className="font-semibold">
                            {tx(meta.interestLabel)}:
                          </span>{" "}
                          {inq.productInterest}
                        </p>
                      )}

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {inq.message}
                      </p>
                    </button>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openMessage(inq)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0057d9] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#0047b3] sm:flex-initial"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {tx("Open")}
                      </button>
                      <button
                        type="button"
                        onClick={() => void remove(inq.id)}
                        aria-label={tx("Delete")}
                        className="rounded-xl border border-red-200 bg-white p-2 text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Full Message Detail Modal */}
      {active && (() => {
        const meta = getTypeMeta(active.type);
        const TypeIcon = meta.icon;
        const mailtoBody = `Hello ${active.fullName},\n\nThank you for contacting us (Ref: ${active.referenceCode}) regarding "${active.subject}".\n\n`;
        return (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#0a1f44]/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => onSelectId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.subject}
          >
            <div
              className="pb-safe max-h-[92dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border border-sky-100 bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase",
                        meta.badgeCls
                      )}
                    >
                      <TypeIcon className="h-3 w-3" />
                      {tx(meta.label)}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase",
                        getStatusBadge(active.status)
                      )}
                    >
                      {tx(active.status)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        void copyValue("ref", active.referenceCode)
                      }
                      className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600 hover:bg-slate-200"
                      title={tx("Copy reference code")}
                    >
                      {active.referenceCode}
                      {copiedKey === "ref" ? (
                        <Check className="h-3 w-3 text-emerald-600" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </button>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-extrabold text-[#0a1f44] sm:text-xl">
                    {active.subject}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {tx("Received")} {formatDate(active.createdAt)} •{" "}
                    {formatRelativeTime(active.createdAt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectId(null)}
                  aria-label={tx("Close")}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4 text-sm">
                {/* Sender Details */}
                <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-xs sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0057d9]" />
                    <div className="min-w-0">
                      <p className="font-bold text-[#0a1f44]">
                        {active.fullName}
                      </p>
                      <div className="flex items-center gap-1">
                        <a
                          href={`mailto:${active.email}`}
                          className="break-all text-[#0057d9] hover:underline"
                        >
                          {active.email}
                        </a>
                        <button
                          type="button"
                          onClick={() => void copyValue("email", active.email)}
                          className="rounded p-0.5 text-slate-400 hover:text-slate-700"
                          aria-label={tx("Copy email")}
                        >
                          {copiedKey === "email" ? (
                            <Check className="h-3 w-3 text-emerald-600" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                  {active.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#0057d9]" />
                      <a
                        href={`tel:${active.phone.replace(/[^+\d]/g, "")}`}
                        className="font-medium text-[#0a1f44] hover:text-[#0057d9]"
                        dir="ltr"
                      >
                        {active.phone}
                      </a>
                    </div>
                  )}
                  {active.company && (
                    <div className="flex items-center gap-2">
                      <Building2 className="h-3.5 w-3.5 shrink-0 text-[#0057d9]" />
                      <span className="font-medium text-[#0a1f44]">
                        {active.company}
                      </span>
                    </div>
                  )}
                  {active.country && (
                    <div className="flex items-center gap-2">
                      <Globe className="h-3.5 w-3.5 shrink-0 text-[#0057d9]" />
                      <span className="font-medium text-[#0a1f44]">
                        {active.country}
                      </span>
                    </div>
                  )}
                  {active.productInterest && (
                    <div className="flex items-start gap-2 sm:col-span-2">
                      <Tag className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0057d9]" />
                      <span>
                        <strong className="text-[#0a1f44]">
                          {tx(meta.interestLabel)}:
                        </strong>{" "}
                        {active.productInterest}
                      </span>
                    </div>
                  )}
                </div>

                {/* Message Body */}
                <div>
                  <p className="mb-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                    {tx("Message")}
                  </p>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 leading-relaxed whitespace-pre-line text-slate-700">
                    {active.message}
                  </div>
                </div>

                {/* Internal Admin Notes */}
                <div className="rounded-2xl border border-sky-100 bg-[#f7fbff] p-3.5">
                  <label className={labelCls}>
                    {tx("Internal Admin Notes (private)")}
                  </label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={currentNotes}
                    onChange={(e) =>
                      setNotesDrafts((prev) => ({
                        ...prev,
                        [active.id]: e.target.value,
                      }))
                    }
                    placeholder={tx(
                      "Add follow-up notes, assigned rep, or quote details..."
                    )}
                  />
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      disabled={savingNotes}
                      onClick={() => void saveNotes()}
                      className={btnSecondaryCls}
                    >
                      {savingNotes ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Save className="h-3 w-3" />
                      )}
                      {tx("Save Notes")}
                    </button>
                  </div>
                </div>

                {/* Status & Reply Actions */}
                <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {(["new", "read", "replied", "archived"] as const).map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => void updateStatus(active.id, st)}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold capitalize transition",
                            active.status === st
                              ? "bg-emerald-600 text-white"
                              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                          )}
                        >
                          {active.status === st && (
                            <CheckCircle2 className="h-3 w-3" />
                          )}
                          {tx(st)}
                        </button>
                      )
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void remove(active.id)}
                      className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-white px-3 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {tx("Delete")}
                    </button>
                    <a
                      href={`mailto:${active.email}?subject=${encodeURIComponent(
                        `Re: [${active.referenceCode}] ${active.subject}`
                      )}&body=${encodeURIComponent(mailtoBody)}`}
                      onClick={() => {
                        if (active.status !== "replied") {
                          void updateStatus(active.id, "replied", true);
                        }
                      }}
                      className={btnPrimaryCls}
                    >
                      <Mail className="h-4 w-4" />
                      {tx("Reply via Email")}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
