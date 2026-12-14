"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  FlaskConical,
  Droplets,
  Sparkles,
  HeartHandshake,
  ArrowRight,
  X,
  Package,
  ShieldCheck,
  Play,
  FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "./LanguageProvider";

export interface CatalogCategory {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  iconName: string;
}

export interface CatalogProduct {
  id: number;
  categoryId: number;
  name: string;
  slug: string;
  casNumber: string;
  purity: string;
  grade: string;
  packaging: string;
  shortDesc: string;
  description: string;
  applications: string;
  imageUrl: string;
  videoUrl: string;
  featured: boolean;
}

interface ProductCatalogProps {
  categories: CatalogCategory[];
  products: CatalogProduct[];
  categoriesEyebrow: string;
  categoriesTitle: string;
  categoriesSubtitle: string;
  productsEyebrow: string;
  productsTitle: string;
  productsSubtitle: string;
}

function CategoryIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Droplets":
      return <Droplets className={className} />;
    case "HeartHandshake":
      return <HeartHandshake className={className} />;
    default:
      return <FlaskConical className={className} />;
  }
}

export function ProductCatalog({
  categories,
  products,
  categoriesEyebrow,
  categoriesTitle,
  categoriesSubtitle,
  productsEyebrow,
  productsTitle,
  productsSubtitle,
}: ProductCatalogProps) {
  const { tx } = useLanguage();
  const [activeCategoryId, setActiveCategoryId] = useState<number | "all">("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<CatalogProduct | null>(null);
  const [showVideoInModal, setShowVideoInModal] = useState(false);

  const catMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  const countByCategory = useMemo(() => {
    const counts = new Map<number, number>();
    for (const p of products) {
      counts.set(p.categoryId, (counts.get(p.categoryId) ?? 0) + 1);
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (activeCategoryId !== "all" && p.categoryId !== activeCategoryId) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.casNumber.toLowerCase().includes(q) ||
        p.applications.toLowerCase().includes(q) ||
        tx(p.name).toLowerCase().includes(q) ||
        tx(p.shortDesc).toLowerCase().includes(q)
      );
    });
  }, [products, activeCategoryId, query, tx]);

  const handleSelectCategory = (id: number) => {
    setActiveCategoryId(id);
    const el = document.getElementById("catalog-items");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* 4 Core Production Verticals */}
      <section className="relative bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#0057d9] uppercase">
              {tx(categoriesEyebrow)}
            </span>
            <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#0a1f44] sm:text-4xl">
              {tx(categoriesTitle)}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {tx(categoriesSubtitle)}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {categories.map((cat) => {
              const itemCount = countByCategory.get(cat.id) ?? 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-sky-100 bg-white text-start shadow-[0_14px_35px_-20px_rgba(10,31,68,0.22)] transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_24px_50px_-20px_rgba(0,87,217,0.28)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-sky-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cat.imageUrl}
                      alt={tx(cat.name)}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f44]/40 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/92 text-[#0057d9] shadow-sm backdrop-blur-sm">
                      <CategoryIcon name={cat.iconName} className="h-5 w-5" />
                    </div>
                    <span className="absolute right-3 bottom-3 rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-bold text-[#0a1f44] backdrop-blur-sm">
                      {itemCount} {itemCount === 1 ? tx("Item") : tx("Items")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-bold tracking-wider text-[#0095ff] uppercase">
                      {tx(cat.tagline)}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-extrabold text-[#0a1f44]">
                      {tx(cat.name)}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {tx(cat.description)}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0057d9] transition group-hover:gap-2.5">
                      {tx("Browse Chemicals")} <ArrowRight className="rtl-flip h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filterable Chemical Items Catalog */}
      <section
        id="catalog"
        className="bg-lab-grid relative border-y border-sky-100 bg-[#f6fafe] py-16 sm:py-24"
      >
        <div id="catalog-items" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#0057d9] uppercase shadow-xs">
                {tx(productsEyebrow)}
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-[#0a1f44] sm:text-4xl">
                {tx(productsTitle)}
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                {tx(productsSubtitle)}
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tx("Search chemical, CAS, or use...")}
                className="w-full rounded-full border border-sky-200 bg-white py-2.5 pr-4 pl-10 text-sm text-[#0a1f44] shadow-xs placeholder:text-slate-400 focus:border-[#0057d9] focus:ring-2 focus:ring-[#0057d9]/15 focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Pills — horizontal scroll on small phones */}
          <div className="scroll-touch -mx-4 mt-7 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0">
            <button
              type="button"
              onClick={() => setActiveCategoryId("all")}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm",
                activeCategoryId === "all"
                  ? "bg-[#0057d9] text-white shadow-md shadow-[#0057d9]/25"
                  : "border border-sky-200 bg-white text-slate-700 hover:border-sky-300 hover:text-[#0057d9]"
              )}
            >
              {tx("All Chemicals")} ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm",
                  activeCategoryId === cat.id
                    ? "bg-[#0057d9] text-white shadow-md shadow-[#0057d9]/25"
                    : "border border-sky-200 bg-white text-slate-700 hover:border-sky-300 hover:text-[#0057d9]"
                )}
              >
                {tx(cat.name)} ({countByCategory.get(cat.id) ?? 0})
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-dashed border-sky-200 bg-white p-12 text-center">
              <FlaskConical className="mx-auto h-10 w-10 text-sky-300" />
              <p className="font-display mt-3 text-lg font-bold text-[#0a1f44]">
                {tx("No matching chemicals found")}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {tx("Try clearing your search or switching categories.")}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategoryId("all");
                }}
                className="mt-4 rounded-full bg-sky-50 px-4 py-2 text-xs font-bold text-[#0057d9] hover:bg-sky-100"
              >
                {tx("Reset Filters")}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const cat = catMap.get(product.categoryId);
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-[0_12px_30px_-18px_rgba(10,31,68,0.18)] transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_22px_44px_-18px_rgba(0,87,217,0.24)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-sky-50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.imageUrl}
                        alt={tx(product.name)}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {cat && (
                          <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-[#0057d9] shadow-xs backdrop-blur-sm">
                            {tx(cat.name)}
                          </span>
                        )}
                      </div>
                      {product.videoUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelected(product);
                            setShowVideoInModal(true);
                          }}
                          className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#0a1f44]/85 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm transition hover:bg-[#0057d9]"
                        >
                          <Play className="h-3 w-3 fill-current" />
                          {tx("Watch Clip")}
                        </button>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500">
                        <span className="font-mono">
                          {product.casNumber ? `CAS: ${product.casNumber}` : tx(product.grade)}
                        </span>
                        <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">
                          {product.purity}
                        </span>
                      </div>

                      <h3 className="font-display mt-2 text-lg leading-snug font-extrabold text-[#0a1f44]">
                        {tx(product.name)}
                      </h3>

                      <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
                        {tx(product.shortDesc)}
                      </p>

                      <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                        <Package className="h-3.5 w-3.5 shrink-0 text-[#0095ff]" />
                        <span className="truncate">{tx(product.packaging)}</span>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                        <button
                          type="button"
                          onClick={() => {
                            setSelected(product);
                            setShowVideoInModal(false);
                          }}
                          className="inline-flex items-center gap-1.5 py-1 text-xs font-bold text-[#0057d9] transition hover:underline"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          {tx("Specs & Details")}
                        </button>
                        <Link
                          href={`/contact?type=enquiry&product=${encodeURIComponent(product.name)}`}
                          className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-3.5 py-2 text-xs font-bold text-[#0057d9] transition hover:bg-[#0057d9] hover:text-white"
                        >
                          {tx("Request Quote")}
                          <ArrowRight className="rtl-flip h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Product Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0a1f44]/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={tx(selected.name)}
        >
          <div
            className="pb-safe relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl border border-sky-100 bg-white shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0a1f44] shadow-md transition hover:bg-slate-100"
              aria-label={tx("Close")}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-sky-50">
              {showVideoInModal && selected.videoUrl ? (
                <video
                  src={selected.videoUrl}
                  poster={selected.imageUrl}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={selected.imageUrl}
                  alt={tx(selected.name)}
                  className="h-full w-full object-cover"
                />
              )}
              {selected.videoUrl && (
                <button
                  type="button"
                  onClick={() => setShowVideoInModal((v) => !v)}
                  className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#0a1f44]/85 px-4 py-2 text-xs font-bold text-white backdrop-blur-md transition hover:bg-[#0057d9]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {showVideoInModal ? tx("Show Photo") : tx("Play Product Video")}
                </button>
              )}
            </div>

            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                {catMap.get(selected.categoryId) && (
                  <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-[#0057d9]">
                    {tx(catMap.get(selected.categoryId)?.name)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {tx("COA & SDS Ready")}
                </span>
              </div>

              <h3 className="font-display mt-3 text-xl font-extrabold text-[#0a1f44] sm:text-3xl">
                {tx(selected.name)}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {tx(selected.description)}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-sky-100 bg-[#f6fafe] p-3">
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    {tx("CAS Number")}
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-[#0a1f44]">
                    {selected.casNumber || "N/A"}
                  </p>
                </div>
                <div className="rounded-2xl border border-sky-100 bg-[#f6fafe] p-3">
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    {tx("Purity / Assay")}
                  </p>
                  <p className="mt-1 text-xs font-bold text-emerald-700">
                    {selected.purity}
                  </p>
                </div>
                <div className="rounded-2xl border border-sky-100 bg-[#f6fafe] p-3">
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    {tx("Grade")}
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#0a1f44]">
                    {tx(selected.grade)}
                  </p>
                </div>
                <div className="rounded-2xl border border-sky-100 bg-[#f6fafe] p-3">
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    {tx("Packaging")}
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#0a1f44]">
                    {tx(selected.packaging)}
                  </p>
                </div>
              </div>

              {selected.applications && (
                <div className="mt-6">
                  <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    {tx("Typical Applications")}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selected.applications.split(",").map((app) => (
                      <span
                        key={app.trim()}
                        className="rounded-full border border-sky-100 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {tx(app.trim())}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
                <Link
                  href={`/contact?type=enquiry&product=${encodeURIComponent(selected.name)}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0057d9] to-[#0095ff] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 sm:flex-initial"
                >
                  {tx("Request Quote, Sample & COA")}
                  <ArrowRight className="rtl-flip h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  {tx("Close")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
