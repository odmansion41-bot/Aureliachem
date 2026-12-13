"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  MessageSquare,
  Handshake,
  TrendingUp,
  FileEdit,
  ShieldCheck,
  Sparkles,
  Upload,
  Loader2,
  Copy,
  Film,
  Image as ImageIcon,
  RefreshCw,
} from "lucide-react";
import { adminFetch } from "@/lib/admin-client";
import { useLanguage } from "@/components/LanguageProvider";
import { cn, formatRelativeTime } from "@/lib/utils";
import {
  type AdminMediaDTO,
  type AdminNotificationDTO,
  type AdminTabKey,
  btnPrimaryCls,
  btnSecondaryCls,
} from "./admin-types";

export function NotificationTypeIcon({
  type,
  className = "h-4 w-4",
}: {
  type: string;
  className?: string;
}) {
  switch (type) {
    case "inquiry":
      return <MessageSquare className={className} />;
    case "partnership":
      return <Handshake className={className} />;
    case "investment":
      return <TrendingUp className={className} />;
    case "content":
      return <FileEdit className={className} />;
    case "security":
      return <ShieldCheck className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

export function notificationTone(type: string): string {
  switch (type) {
    case "inquiry":
      return "bg-sky-50 text-[#0057d9]";
    case "partnership":
      return "bg-indigo-50 text-indigo-600";
    case "investment":
      return "bg-emerald-50 text-emerald-600";
    case "content":
      return "bg-cyan-50 text-cyan-700";
    case "security":
      return "bg-amber-50 text-amber-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

export function NotificationsTab({
  notifications,
  onMarkRead,
  onMarkAllRead,
  onClearRead,
  onDelete,
  onNavigate,
  onRefresh,
}: {
  notifications: AdminNotificationDTO[];
  onMarkRead: (id: number, isRead: boolean) => Promise<void>;
  onMarkAllRead: () => Promise<void>;
  onClearRead: () => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  onNavigate: (
    tab: AdminTabKey,
    opts?: { entityId?: number | null; notifType?: string }
  ) => void;
  onRefresh: () => Promise<void>;
}) {
  const { tx } = useLanguage();
  const [filter, setFilter] = useState<string>("all");
  const [refreshing, setRefreshing] = useState(false);

  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const readCount = notifications.length - unreadCount;

  const visible = notifications.filter((n) => {
    if (filter === "all") return true;
    if (filter === "unread") return !n.isRead;
    if (filter === "inquiries") {
      return n.type === "inquiry" || n.type === "partnership" || n.type === "investment";
    }
    return n.type === filter;
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
            {tx("Notifications")} ({notifications.length})
          </h2>
          <p className="text-xs text-slate-500">
            {unreadCount} {tx("unread")} • {tx("Real-time alerts for inquiries, CMS edits, and security events.")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRefresh}
            className={btnSecondaryCls}
          >
            <RefreshCw className={cn("h-3.5 w-3.5", refreshing && "animate-spin")} />
            {tx("Refresh")}
          </button>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => void onMarkAllRead()}
              className={btnSecondaryCls}
            >
              <CheckCheck className="h-3.5 w-3.5 text-emerald-600" />
              {tx("Mark all read")}
            </button>
          )}
          {readCount > 0 && (
            <button
              type="button"
              onClick={() => void onClearRead()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {tx("Clear read")}
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="scroll-touch -mx-1 mt-5 flex items-center gap-1.5 overflow-x-auto px-1 pb-1">
        {[
          { key: "all", label: "All" },
          { key: "unread", label: "Unread" },
          { key: "inquiries", label: "Inquiries" },
          { key: "content", label: "Content" },
          { key: "security", label: "Security" },
          { key: "system", label: "System" },
        ].map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={cn(
              "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition",
              filter === f.key
                ? "bg-[#0057d9] text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            )}
          >
            {tx(f.label)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-200 p-10 text-center">
          <Bell className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-2 text-sm font-semibold text-slate-500">
            {tx("No notifications in this view.")}
          </p>
        </div>
      ) : (
        <div className="mt-5 divide-y divide-slate-100">
          {visible.map((n) => (
            <div
              key={n.id}
              className={cn(
                "flex flex-col gap-3 rounded-2xl px-3 py-4 transition sm:flex-row sm:items-start sm:justify-between",
                !n.isRead && "bg-sky-50/55"
              )}
            >
              <button
                type="button"
                onClick={() => {
                  if (!n.isRead) void onMarkRead(n.id, true);
                  if (n.linkTab) {
                    onNavigate(n.linkTab as AdminTabKey, {
                      entityId: n.entityId,
                      notifType: n.type,
                    });
                  }
                }}
                className="flex min-w-0 flex-1 items-start gap-3 text-start"
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                    notificationTone(n.type)
                  )}
                >
                  <NotificationTypeIcon type={n.type} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!n.isRead && (
                      <span className="h-2 w-2 rounded-full bg-[#0057d9]" />
                    )}
                    <p className="font-display text-sm font-bold text-[#0a1f44]">
                      {tx(n.title)}
                    </p>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 uppercase">
                      {tx(n.type)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {tx(n.message)}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {formatRelativeTime(n.createdAt)}
                  </p>
                </div>
              </button>

              <div className="flex shrink-0 items-center gap-1.5 ps-12 sm:ps-0">
                <button
                  type="button"
                  onClick={() => void onMarkRead(n.id, !n.isRead)}
                  title={n.isRead ? tx("Mark unread") : tx("Mark read")}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-600 hover:bg-slate-50"
                >
                  <Check className="h-3.5 w-3.5" />
                  {n.isRead ? tx("Unread") : tx("Read")}
                </button>
                <button
                  type="button"
                  onClick={() => void onDelete(n.id)}
                  aria-label={tx("Delete")}
                  className="rounded-xl border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function MediaLibraryTab({
  onNotify,
}: {
  onNotify: (msg: string, type?: "ok" | "err") => void;
}) {
  const { tx } = useLanguage();
  const [items, setItems] = useState<AdminMediaDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [filter, setFilter] = useState<"all" | "upload" | "builtin">("all");
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const loadMedia = useCallback(async (showSpinner = false) => {
    if (showSpinner) setLoading(true);
    try {
      const res = await adminFetch("/api/admin/media", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as AdminMediaDTO[];
        setItems(data);
      }
    } catch {
      onNotify("Failed to load media library.", "err");
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await adminFetch("/api/admin/media", { cache: "no-store" });
        if (!cancelled && res.ok) {
          const data = (await res.json()) as AdminMediaDTO[];
          if (!cancelled) setItems(data);
        }
      } catch {
        // ignore initial load error
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      onNotify(
        "File exceeds 4 MB. For larger videos, paste a hosted MP4 URL directly in the section.",
        "err"
      );
      if (inputRef.current) inputRef.current.value = "";
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await adminFetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        onNotify(data?.error || "Upload failed", "err");
        return;
      }
      onNotify("File uploaded to Media Library.");
      await loadMedia();
    } catch {
      onNotify("Network error during upload.", "err");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleDelete = async (filename: string) => {
    if (!confirm(tx("Delete this uploaded file permanently?"))) return;
    const res = await adminFetch(`/api/admin/media/${encodeURIComponent(filename)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.filename !== filename));
      onNotify("File deleted.");
    } else {
      onNotify("Could not delete file.", "err");
    }
  };

  const copyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      onNotify("URL copied to clipboard.");
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch {
      onNotify(url, "ok");
    }
  };

  const visible = items.filter((i) => (filter === "all" ? true : i.source === filter));

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
            {tx("Media Library")} ({items.length})
          </h2>
          <p className="text-xs text-slate-500">
            {tx("Upload logos, product photos, and short MP4 clips (up to 4 MB, stored permanently in the database), then copy URLs into any section.")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/*,video/mp4,video/webm"
            onChange={handleUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className={btnPrimaryCls}
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            {uploading ? tx("Uploading...") : tx("Upload File")}
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {(
          [
            { key: "all", label: "All Assets" },
            { key: "upload", label: "Uploaded" },
            { key: "builtin", label: "Built-in" },
          ] as const
        ).map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-bold transition",
              filter === f.key
                ? "bg-[#0057d9] text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            )}
          >
            {tx(f.label)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-10 flex items-center justify-center gap-2 py-10 text-sm text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin text-[#0057d9]" />
          {tx("Loading media...")}
        </div>
      ) : visible.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-200 p-10 text-center text-sm text-slate-500">
          {tx("No files found. Click Upload File to add images or videos.")}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((item) => (
            <div
              key={`${item.source}-${item.filename}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-slate-50"
            >
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-white">
                {item.kind === "image" ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={item.url}
                    alt={item.filename}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-slate-500">
                    <Film className="h-8 w-8 text-[#0057d9]" />
                    <span className="text-[10px] font-bold uppercase">MP4</span>
                  </div>
                )}
                <span
                  className={cn(
                    "absolute top-2 left-2 rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase",
                    item.source === "upload"
                      ? "bg-[#0057d9] text-white"
                      : "bg-white/90 text-slate-700"
                  )}
                >
                  {item.source === "upload" ? tx("Uploaded") : tx("Built-in")}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-3">
                <p className="truncate text-xs font-bold text-[#0a1f44]" title={item.filename}>
                  {item.filename}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-500">
                  {item.kind === "image" ? (
                    <ImageIcon className="h-3 w-3" />
                  ) : (
                    <Film className="h-3 w-3" />
                  )}
                  {formatBytes(item.size)}
                </p>
                <div className="mt-2.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => void copyUrl(item.url)}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-sky-50 hover:text-[#0057d9]"
                  >
                    {copiedUrl === item.url ? (
                      <Check className="h-3 w-3 text-emerald-600" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    {copiedUrl === item.url ? tx("Copied") : tx("Copy URL")}
                  </button>
                  {item.source === "upload" && (
                    <button
                      type="button"
                      onClick={() => void handleDelete(item.filename)}
                      aria-label={tx("Delete")}
                      className="rounded-lg border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
