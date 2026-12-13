"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Upload, Loader2, Image as ImageIcon, Film } from "lucide-react";
import { adminFetch } from "@/lib/admin-client";

interface MediaUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  kind?: "image" | "video";
  helperText?: string;
}

export function MediaUploadField({
  label,
  value,
  onChange,
  accept = "image/*",
  kind = "image",
  helperText,
}: MediaUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    if (file.size > 4 * 1024 * 1024) {
      setError(
        "File is larger than 4 MB. For large videos or images, paste a hosted URL instead."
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
        setError(data?.error || "Upload failed");
        return;
      }
      onChange(data.url);
    } catch {
      setError("Network error during upload");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-[#0a1f44]">{label}</label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={kind === "video" ? "https://...mp4 or upload" : "/images/... or https://..."}
          className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
        />
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-bold text-[#0057d9] transition hover:bg-sky-100 disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="h-3.5 w-3.5" />
              Upload {kind === "video" ? "Video" : "Image"}
            </>
          )}
        </button>
      </div>
      <p className="text-[11px] text-slate-500">
        {helperText ??
          (kind === "video"
            ? "Upload MP4/WEBM up to 4 MB, or paste a hosted MP4 URL for larger videos."
            : "Upload PNG, JPG, WEBP, GIF, or SVG up to 4 MB, or paste an image URL.")}
      </p>
      {error && <p className="text-[11px] font-medium text-red-600">{error}</p>}
      {value && kind === "image" && (
        <div className="mt-2 inline-flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Preview"
            className="h-14 w-20 rounded-lg border border-white bg-white object-cover shadow-xs"
          />
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
            <ImageIcon className="h-3.5 w-3.5" />
            Live preview
          </span>
        </div>
      )}
      {value && kind === "video" && (
        <p className="inline-flex items-center gap-1 text-[11px] text-emerald-700">
          <Film className="h-3 w-3" />
          Video source set: <span className="max-w-xs truncate font-mono">{value}</span>
        </p>
      )}
    </div>
  );
}
