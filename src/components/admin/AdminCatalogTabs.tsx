"use client";

import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Loader2,
  Mail,
  Building2,
  Globe,
  CheckCircle2,
  Search,
  Download,
  Star,
} from "lucide-react";
import { MediaUploadField } from "./MediaUploadField";
import {
  type AdminCategoryDTO,
  type AdminProductDTO,
  type AdminVideoDTO,
  type AdminBranchDTO,
  type AdminMilestoneDTO,
  type AdminPolicyDTO,
  type AdminInquiryDTO,
  inputCls,
  labelCls,
  btnPrimaryCls,
  btnSecondaryCls,
} from "./admin-types";
import { formatDate } from "@/lib/utils";
import { adminFetch } from "@/lib/admin-client";

type NotifyFn = (msg: string, type?: "ok" | "err") => void;

/* ---------------- CATEGORIES & PRODUCTS ---------------- */

export function ProductsTab({
  categories,
  setCategories,
  products,
  setProducts,
  onNotify,
}: {
  categories: AdminCategoryDTO[];
  setCategories: (v: AdminCategoryDTO[]) => void;
  products: AdminProductDTO[];
  setProducts: (v: AdminProductDTO[]) => void;
  onNotify: NotifyFn;
}) {
  const [editingCat, setEditingCat] = useState<Partial<AdminCategoryDTO> | null>(null);
  const [editingProd, setEditingProd] = useState<Partial<AdminProductDTO> | null>(null);
  const [prodQuery, setProdQuery] = useState("");
  const [prodCatFilter, setProdCatFilter] = useState<number | "all">("all");
  const [busy, setBusy] = useState(false);

  const visibleProducts = products.filter((p) => {
    if (prodCatFilter !== "all" && p.categoryId !== prodCatFilter) return false;
    const q = prodQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.casNumber.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q)
    );
  });

  const saveCategory = async () => {
    if (!editingCat) return;
    setBusy(true);
    try {
      const isNew = !editingCat.id;
      const res = await adminFetch(
        isNew ? "/api/admin/categories" : `/api/admin/categories/${editingCat.id}`,
        {
          method: isNew ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingCat),
        }
      );
      const data = await res.json();
      if (!res.ok) return onNotify(data?.error || "Save failed", "err");
      if (isNew) setCategories([...categories, data]);
      else setCategories(categories.map((c) => (c.id === data.id ? data : c)));
      setEditingCat(null);
      onNotify("Category saved.");
    } finally {
      setBusy(false);
    }
  };

  const deleteCategory = async (id: number) => {
    if (!confirm("Delete this category and all its products?")) return;
    const res = await adminFetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      setCategories(categories.filter((c) => c.id !== id));
      setProducts(products.filter((p) => p.categoryId !== id));
      onNotify("Category deleted.");
    }
  };

  const saveProduct = async () => {
    if (!editingProd) return;
    setBusy(true);
    try {
      const isNew = !editingProd.id;
      const res = await adminFetch(
        isNew ? "/api/admin/products" : `/api/admin/products/${editingProd.id}`,
        {
          method: isNew ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingProd),
        }
      );
      const data = await res.json();
      if (!res.ok) return onNotify(data?.error || "Save failed", "err");
      if (isNew) setProducts([...products, data]);
      else setProducts(products.map((p) => (p.id === data.id ? data : p)));
      setEditingProd(null);
      onNotify("Chemical product saved.");
    } finally {
      setBusy(false);
    }
  };

  const deleteProduct = async (id: number) => {
    if (!confirm("Delete this product?")) return;
    const res = await adminFetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts(products.filter((p) => p.id !== id));
      onNotify("Product deleted.");
    }
  };

  const catName = (id: number) =>
    categories.find((c) => c.id === id)?.name ?? "Uncategorized";

  return (
    <div className="space-y-8">
      {/* Categories */}
      <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
              Product Categories ({categories.length})
            </h2>
            <p className="text-xs text-slate-500">
              Detergents, bathing soap, body cream, skincare, or add new divisions.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditingCat({
                name: "",
                tagline: "",
                description: "",
                imageUrl: "/images/cat-detergents.jpg",
                iconName: "FlaskConical",
                sortOrder: categories.length + 1,
              })
            }
            className={btnPrimaryCls}
          >
            <Plus className="h-4 w-4" /> Add Category
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-slate-50"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cat.imageUrl} alt={cat.name} className="h-28 w-full object-cover" />
              <div className="flex flex-1 flex-col p-3.5">
                <p className="font-display text-sm font-bold text-[#0a1f44]">{cat.name}</p>
                <p className="mt-0.5 line-clamp-2 flex-1 text-xs text-slate-500">
                  {cat.tagline}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingCat(cat)}
                    className={btnSecondaryCls}
                  >
                    <Pencil className="h-3 w-3" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCategory(cat.id)}
                    className="rounded-xl border border-red-200 bg-white px-2.5 py-2 text-xs font-bold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Products */}
      <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
              Chemical Items &amp; Raw Materials ({products.length})
            </h2>
            <p className="text-xs text-slate-500">
              Manage photos, videos, CAS numbers, purity, packaging, and descriptions.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditingProd({
                categoryId: categories[0]?.id ?? 1,
                name: "",
                casNumber: "",
                purity: "99.0%",
                grade: "Cosmetic / Industrial Grade",
                packaging: "25 kg Bag / 200 kg Drum",
                shortDesc: "",
                description: "",
                applications: "",
                imageUrl: "/images/cat-detergents.jpg",
                videoUrl: "",
                featured: true,
                sortOrder: products.length + 1,
              })
            }
            className={btnPrimaryCls}
          >
            <Plus className="h-4 w-4" /> Add Product
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={prodQuery}
              onChange={(e) => setProdQuery(e.target.value)}
              placeholder="Search by name, CAS, or summary..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-10 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:outline-none"
            />
          </div>
          <select
            value={prodCatFilter}
            onChange={(e) =>
              setProdCatFilter(
                e.target.value === "all" ? "all" : Number(e.target.value)
              )
            }
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-[#0a1f44] focus:border-[#0057d9] focus:outline-none sm:w-56"
          >
            <option value="all">All Categories ({products.length})</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Mobile Card List */}
        <div className="mt-4 space-y-3 md:hidden">
          {visibleProducts.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5"
            >
              <div className="flex items-start gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="h-14 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-bold text-[#0a1f44]">
                      {p.name}
                    </p>
                    {p.featured && (
                      <Star className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-400" />
                    )}
                  </div>
                  <p className="text-[11px] font-semibold text-[#0057d9]">
                    {catName(p.categoryId)}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {p.casNumber || "—"} • {p.purity}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingProd(p)}
                  className={`${btnSecondaryCls} flex-1`}
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => deleteProduct(p.id)}
                  className="rounded-xl border border-red-200 bg-white px-3 py-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="scroll-touch mt-5 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                <th className="py-3 pr-4">Item</th>
                <th className="py-3 pr-4">Category</th>
                <th className="py-3 pr-4">CAS / Purity</th>
                <th className="py-3 pr-4">Packaging</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleProducts.map((p) => (
                <tr key={p.id} className="hover:bg-sky-50/40">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        className="h-10 w-14 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold text-[#0a1f44]">{p.name}</p>
                        <p className="line-clamp-1 text-xs text-slate-500">{p.shortDesc}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-xs font-semibold text-[#0057d9]">
                    {catName(p.categoryId)}
                  </td>
                  <td className="py-3 pr-4 text-xs">
                    <span className="font-mono text-slate-600">{p.casNumber || "—"}</span>
                    <span className="ml-2 rounded bg-emerald-50 px-1.5 py-0.5 font-bold text-emerald-700">
                      {p.purity}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-xs text-slate-600">{p.packaging}</td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingProd(p)}
                        className={btnSecondaryCls}
                      >
                        <Pencil className="h-3 w-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(p.id)}
                        className="rounded-xl border border-red-200 px-2.5 py-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Modal */}
      {editingCat && (
        <Modal
          title={editingCat.id ? "Edit Category" : "New Category"}
          onClose={() => setEditingCat(null)}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Name *</label>
                <input
                  className={inputCls}
                  value={editingCat.name ?? ""}
                  onChange={(e) => setEditingCat({ ...editingCat, name: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Tagline *</label>
                <input
                  className={inputCls}
                  value={editingCat.tagline ?? ""}
                  onChange={(e) => setEditingCat({ ...editingCat, tagline: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Description *</label>
              <textarea
                rows={3}
                className={inputCls}
                value={editingCat.description ?? ""}
                onChange={(e) =>
                  setEditingCat({ ...editingCat, description: e.target.value })
                }
              />
            </div>
            <MediaUploadField
              label="Category Image *"
              value={editingCat.imageUrl ?? ""}
              onChange={(url) => setEditingCat({ ...editingCat, imageUrl: url })}
            />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Icon</label>
                <select
                  className={inputCls}
                  value={editingCat.iconName ?? "FlaskConical"}
                  onChange={(e) =>
                    setEditingCat({ ...editingCat, iconName: e.target.value })
                  }
                >
                  <option value="Sparkles">Sparkles (Detergents)</option>
                  <option value="Droplets">Droplets (Soap)</option>
                  <option value="HeartHandshake">Heart (Body Cream)</option>
                  <option value="FlaskConical">Flask (Skincare)</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Sort Order</label>
                <input
                  type="number"
                  className={inputCls}
                  value={editingCat.sortOrder ?? 0}
                  onChange={(e) =>
                    setEditingCat({ ...editingCat, sortOrder: Number(e.target.value) })
                  }
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingCat(null)} className={btnSecondaryCls}>
                Cancel
              </button>
              <button type="button" disabled={busy} onClick={saveCategory} className={btnPrimaryCls}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Category
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Product Modal */}
      {editingProd && (
        <Modal
          title={editingProd.id ? "Edit Chemical Product" : "New Chemical Product"}
          onClose={() => setEditingProd(null)}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Product Name *</label>
                <input
                  className={inputCls}
                  value={editingProd.name ?? ""}
                  onChange={(e) => setEditingProd({ ...editingProd, name: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Category *</label>
                <select
                  className={inputCls}
                  value={editingProd.categoryId ?? categories[0]?.id}
                  onChange={(e) =>
                    setEditingProd({ ...editingProd, categoryId: Number(e.target.value) })
                  }
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>CAS Number</label>
                <input
                  className={inputCls}
                  value={editingProd.casNumber ?? ""}
                  onChange={(e) =>
                    setEditingProd({ ...editingProd, casNumber: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Purity / Assay</label>
                <input
                  className={inputCls}
                  value={editingProd.purity ?? ""}
                  onChange={(e) => setEditingProd({ ...editingProd, purity: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Grade</label>
                <input
                  className={inputCls}
                  value={editingProd.grade ?? ""}
                  onChange={(e) => setEditingProd({ ...editingProd, grade: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Packaging</label>
                <input
                  className={inputCls}
                  value={editingProd.packaging ?? ""}
                  onChange={(e) =>
                    setEditingProd({ ...editingProd, packaging: e.target.value })
                  }
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Short Summary *</label>
              <input
                className={inputCls}
                value={editingProd.shortDesc ?? ""}
                onChange={(e) =>
                  setEditingProd({ ...editingProd, shortDesc: e.target.value })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Full Description *</label>
              <textarea
                rows={4}
                className={inputCls}
                value={editingProd.description ?? ""}
                onChange={(e) =>
                  setEditingProd({ ...editingProd, description: e.target.value })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Applications (comma-separated)</label>
              <input
                className={inputCls}
                value={editingProd.applications ?? ""}
                onChange={(e) =>
                  setEditingProd({ ...editingProd, applications: e.target.value })
                }
              />
            </div>
            <MediaUploadField
              label="Product Photo *"
              value={editingProd.imageUrl ?? ""}
              onChange={(url) => setEditingProd({ ...editingProd, imageUrl: url })}
            />
            <MediaUploadField
              label="Optional Product Video (MP4)"
              kind="video"
              accept="video/mp4,video/webm"
              value={editingProd.videoUrl ?? ""}
              onChange={(url) => setEditingProd({ ...editingProd, videoUrl: url })}
            />
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0a1f44]">
              <input
                type="checkbox"
                checked={Boolean(editingProd.featured)}
                onChange={(e) =>
                  setEditingProd({ ...editingProd, featured: e.target.checked })
                }
              />
              Featured product
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingProd(null)} className={btnSecondaryCls}>
                Cancel
              </button>
              <button type="button" disabled={busy} onClick={saveProduct} className={btnPrimaryCls}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Product
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ---------------- VIDEOS ---------------- */

export function VideosTab({
  videos,
  setVideos,
  onNotify,
}: {
  videos: AdminVideoDTO[];
  setVideos: (v: AdminVideoDTO[]) => void;
  onNotify: NotifyFn;
}) {
  const [editing, setEditing] = useState<Partial<AdminVideoDTO> | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    if (!editing) return;
    setBusy(true);
    try {
      const isNew = !editing.id;
      const res = await adminFetch(
        isNew ? "/api/admin/videos" : `/api/admin/videos/${editing.id}`,
        {
          method: isNew ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editing),
        }
      );
      const data = await res.json();
      if (!res.ok) return onNotify(data?.error || "Save failed", "err");
      setVideos(isNew ? [...videos, data] : videos.map((v) => (v.id === data.id ? data : v)));
      setEditing(null);
      onNotify("Video saved.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this video?")) return;
    const res = await adminFetch(`/api/admin/videos/${id}`, { method: "DELETE" });
    if (res.ok) {
      setVideos(videos.filter((v) => v.id !== id));
      onNotify("Video deleted.");
    }
  };

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
            Production &amp; Showcase Videos ({videos.length})
          </h2>
          <p className="text-xs text-slate-500">Displayed in the homepage video gallery.</p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              title: "",
              category: "Production",
              description: "",
              videoUrl: "",
              posterUrl: "/images/hero-poster.jpg",
              duration: "0:15",
              featured: false,
              sortOrder: videos.length + 1,
            })
          }
          className={btnPrimaryCls}
        >
          <Plus className="h-4 w-4" /> Add Video
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((v) => (
          <div key={v.id} className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={v.posterUrl} alt={v.title} className="h-36 w-full object-cover" />
            <div className="p-4">
              <span className="text-[10px] font-bold text-[#0095ff] uppercase">
                {v.category} • {v.duration}
              </span>
              <p className="font-display mt-1 text-sm font-bold text-[#0a1f44]">{v.title}</p>
              <p className="mt-1 line-clamp-2 text-xs text-slate-500">{v.description}</p>
              <div className="mt-3 flex items-center gap-2">
                <button type="button" onClick={() => setEditing(v)} className={btnSecondaryCls}>
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => remove(v.id)}
                  className="rounded-xl border border-red-200 bg-white px-2.5 py-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <Modal title={editing.id ? "Edit Video" : "Add Video"} onClose={() => setEditing(null)}>
          <div className="space-y-4">
            <div>
              <label className={labelCls}>Title *</label>
              <input
                className={inputCls}
                value={editing.title ?? ""}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Category *</label>
                <input
                  className={inputCls}
                  value={editing.category ?? ""}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Duration Label</label>
                <input
                  className={inputCls}
                  value={editing.duration ?? ""}
                  onChange={(e) => setEditing({ ...editing, duration: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Description *</label>
              <textarea
                rows={3}
                className={inputCls}
                value={editing.description ?? ""}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </div>
            <MediaUploadField
              label="Video File / URL (MP4) *"
              kind="video"
              accept="video/mp4,video/webm"
              value={editing.videoUrl ?? ""}
              onChange={(url) => setEditing({ ...editing, videoUrl: url })}
            />
            <MediaUploadField
              label="Poster Thumbnail Image *"
              value={editing.posterUrl ?? ""}
              onChange={(url) => setEditing({ ...editing, posterUrl: url })}
            />
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0a1f44]">
              <input
                type="checkbox"
                checked={Boolean(editing.featured)}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              Feature as default selected video
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className={btnSecondaryCls}>
                Cancel
              </button>
              <button type="button" disabled={busy} onClick={save} className={btnPrimaryCls}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Video
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ---------------- BRANCHES ---------------- */

export function BranchesTab({
  branches,
  setBranches,
  onNotify,
}: {
  branches: AdminBranchDTO[];
  setBranches: (v: AdminBranchDTO[]) => void;
  onNotify: NotifyFn;
}) {
  const [editing, setEditing] = useState<Partial<AdminBranchDTO> | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    if (!editing) return;
    setBusy(true);
    try {
      const isNew = !editing.id;
      const res = await adminFetch(
        isNew ? "/api/admin/branches" : `/api/admin/branches/${editing.id}`,
        {
          method: isNew ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editing),
        }
      );
      const data = await res.json();
      if (!res.ok) return onNotify(data?.error || "Save failed", "err");
      setBranches(isNew ? [...branches, data] : branches.map((b) => (b.id === data.id ? data : b)));
      setEditing(null);
      onNotify("Branch saved.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this branch?")) return;
    const res = await adminFetch(`/api/admin/branches/${id}`, { method: "DELETE" });
    if (res.ok) {
      setBranches(branches.filter((b) => b.id !== id));
      onNotify("Branch deleted.");
    }
  };

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
            Global Branches ({branches.length})
          </h2>
          <p className="text-xs text-slate-500">
            Manage US, Canada, Japan, and add additional international locations.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              country: "",
              countryCode: "",
              city: "",
              roleLabel: "Regional Office",
              address: "",
              phone: "",
              email: "",
              establishedYear: new Date().getFullYear(),
              facilitySize: "50,000 sq ft",
              specialty: "",
              imageUrl: "/images/branch-us.jpg",
              mapX: 50,
              mapY: 40,
              isHq: false,
              sortOrder: branches.length + 1,
            })
          }
          className={btnPrimaryCls}
        >
          <Plus className="h-4 w-4" /> Add Branch
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {branches.map((b) => (
          <div key={b.id} className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.imageUrl} alt={b.country} className="h-36 w-full object-cover" />
            <div className="p-4">
              <div className="flex items-center justify-between">
                <p className="font-display text-base font-bold text-[#0a1f44]">
                  {b.country} ({b.countryCode})
                </p>
                {b.isHq && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                    HQ
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-[#0057d9]">{b.city}</p>
              <p className="mt-1 text-xs text-slate-500">{b.address}</p>
              <div className="mt-3 flex items-center gap-2">
                <button type="button" onClick={() => setEditing(b)} className={btnSecondaryCls}>
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => remove(b.id)}
                  className="rounded-xl border border-red-200 bg-white px-2.5 py-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <Modal title={editing.id ? "Edit Branch" : "Add Branch"} onClose={() => setEditing(null)}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className={labelCls}>Country *</label>
                <input
                  className={inputCls}
                  value={editing.country ?? ""}
                  onChange={(e) => setEditing({ ...editing, country: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Code *</label>
                <input
                  className={inputCls}
                  value={editing.countryCode ?? ""}
                  onChange={(e) => setEditing({ ...editing, countryCode: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>City *</label>
                <input
                  className={inputCls}
                  value={editing.city ?? ""}
                  onChange={(e) => setEditing({ ...editing, city: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Role Label *</label>
                <input
                  className={inputCls}
                  value={editing.roleLabel ?? ""}
                  onChange={(e) => setEditing({ ...editing, roleLabel: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Established Year *</label>
                <input
                  type="number"
                  className={inputCls}
                  value={editing.establishedYear ?? 2020}
                  onChange={(e) =>
                    setEditing({ ...editing, establishedYear: Number(e.target.value) })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Phone *</label>
                <input
                  className={inputCls}
                  value={editing.phone ?? ""}
                  onChange={(e) => setEditing({ ...editing, phone: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Email *</label>
                <input
                  type="email"
                  className={inputCls}
                  value={editing.email ?? ""}
                  onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Full Address *</label>
              <input
                className={inputCls}
                value={editing.address ?? ""}
                onChange={(e) => setEditing({ ...editing, address: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Facility Size / Capacity *</label>
              <input
                className={inputCls}
                value={editing.facilitySize ?? ""}
                onChange={(e) => setEditing({ ...editing, facilitySize: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Specialty *</label>
              <textarea
                rows={2}
                className={inputCls}
                value={editing.specialty ?? ""}
                onChange={(e) => setEditing({ ...editing, specialty: e.target.value })}
              />
            </div>
            <MediaUploadField
              label="Branch Photo *"
              value={editing.imageUrl ?? ""}
              onChange={(url) => setEditing({ ...editing, imageUrl: url })}
            />
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className={labelCls}>Map X (%)</label>
                <input
                  type="number"
                  className={inputCls}
                  value={editing.mapX ?? 50}
                  onChange={(e) => setEditing({ ...editing, mapX: Number(e.target.value) })}
                />
              </div>
              <div>
                <label className={labelCls}>Map Y (%)</label>
                <input
                  type="number"
                  className={inputCls}
                  value={editing.mapY ?? 40}
                  onChange={(e) => setEditing({ ...editing, mapY: Number(e.target.value) })}
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0a1f44]">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.isHq)}
                    onChange={(e) => setEditing({ ...editing, isHq: e.target.checked })}
                  />
                  Global HQ
                </label>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className={btnSecondaryCls}>
                Cancel
              </button>
              <button type="button" disabled={busy} onClick={save} className={btnPrimaryCls}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Branch
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ---------------- MILESTONES ---------------- */

export function MilestonesTab({
  milestones,
  setMilestones,
  onNotify,
}: {
  milestones: AdminMilestoneDTO[];
  setMilestones: (v: AdminMilestoneDTO[]) => void;
  onNotify: NotifyFn;
}) {
  const [editing, setEditing] = useState<Partial<AdminMilestoneDTO> | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    if (!editing) return;
    setBusy(true);
    try {
      const isNew = !editing.id;
      const res = await adminFetch(
        isNew ? "/api/admin/milestones" : `/api/admin/milestones/${editing.id}`,
        {
          method: isNew ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editing),
        }
      );
      const data = await res.json();
      if (!res.ok) return onNotify(data?.error || "Save failed", "err");
      setMilestones(
        isNew ? [...milestones, data] : milestones.map((m) => (m.id === data.id ? data : m))
      );
      setEditing(null);
      onNotify("Milestone saved.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this milestone?")) return;
    const res = await adminFetch(`/api/admin/milestones/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMilestones(milestones.filter((m) => m.id !== id));
      onNotify("Milestone deleted.");
    }
  };

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
          Company Timeline ({milestones.length})
        </h2>
        <button
          type="button"
          onClick={() =>
            setEditing({ year: "", title: "", description: "", sortOrder: milestones.length + 1 })
          }
          className={btnPrimaryCls}
        >
          <Plus className="h-4 w-4" /> Add Milestone
        </button>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {milestones.map((m) => (
          <div key={m.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <span className="rounded-full bg-[#0057d9] px-2.5 py-0.5 text-[11px] font-bold text-white">
              {m.year}
            </span>
            <p className="font-display mt-2 text-sm font-bold text-[#0a1f44]">{m.title}</p>
            <p className="mt-1 text-xs text-slate-600">{m.description}</p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => setEditing(m)} className={btnSecondaryCls}>
                <Pencil className="h-3 w-3" /> Edit
              </button>
              <button
                type="button"
                onClick={() => remove(m.id)}
                className="rounded-xl border border-red-200 bg-white px-2.5 py-2 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <Modal
          title={editing.id ? "Edit Milestone" : "Add Milestone"}
          onClose={() => setEditing(null)}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Year / Label *</label>
                <input
                  className={inputCls}
                  value={editing.year ?? ""}
                  onChange={(e) => setEditing({ ...editing, year: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Sort Order</label>
                <input
                  type="number"
                  className={inputCls}
                  value={editing.sortOrder ?? 0}
                  onChange={(e) =>
                    setEditing({ ...editing, sortOrder: Number(e.target.value) })
                  }
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Title *</label>
              <input
                className={inputCls}
                value={editing.title ?? ""}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Description *</label>
              <textarea
                rows={3}
                className={inputCls}
                value={editing.description ?? ""}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className={btnSecondaryCls}>
                Cancel
              </button>
              <button type="button" disabled={busy} onClick={save} className={btnPrimaryCls}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Milestone
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ---------------- POLICIES ---------------- */

export function PoliciesTab({
  policies,
  setPolicies,
  onNotify,
}: {
  policies: AdminPolicyDTO[];
  setPolicies: (v: AdminPolicyDTO[]) => void;
  onNotify: NotifyFn;
}) {
  const [editing, setEditing] = useState<Partial<AdminPolicyDTO> | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    if (!editing) return;
    setBusy(true);
    try {
      const isNew = !editing.id;
      const res = await adminFetch(
        isNew ? "/api/admin/policies" : `/api/admin/policies/${editing.id}`,
        {
          method: isNew ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editing),
        }
      );
      const data = await res.json();
      if (!res.ok) return onNotify(data?.error || "Save failed", "err");
      setPolicies(isNew ? [...policies, data] : policies.map((p) => (p.id === data.id ? data : p)));
      setEditing(null);
      onNotify("Policy saved.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this policy?")) return;
    const res = await adminFetch(`/api/admin/policies/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPolicies(policies.filter((p) => p.id !== id));
      onNotify("Policy deleted.");
    }
  };

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
            Legal &amp; Compliance Policies ({policies.length})
          </h2>
          <p className="text-xs text-slate-500">
            Edit Privacy, Terms, Cookie, GMP, EHS, Global Merchant Compliance, and Shipping policies.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              title: "",
              summary: "",
              content: "",
              lastUpdated: new Date().toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              }),
              sortOrder: policies.length + 1,
            })
          }
          className={btnPrimaryCls}
        >
          <Plus className="h-4 w-4" /> Add Policy
        </button>
      </div>

      <div className="mt-5 divide-y divide-slate-100">
        {policies.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-bold text-[#0a1f44]">{p.title}</p>
              <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{p.summary}</p>
              <p className="mt-1 text-[11px] text-slate-400">
                Slug: #{p.slug} • Updated {p.lastUpdated}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setEditing(p)} className={btnSecondaryCls}>
                <Pencil className="h-3 w-3" /> Edit
              </button>
              <button
                type="button"
                onClick={() => remove(p.id)}
                className="rounded-xl border border-red-200 px-2.5 py-2 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <Modal title={editing.id ? "Edit Policy" : "New Policy"} onClose={() => setEditing(null)}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Title *</label>
                <input
                  className={inputCls}
                  value={editing.title ?? ""}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Last Updated Label *</label>
                <input
                  className={inputCls}
                  value={editing.lastUpdated ?? ""}
                  onChange={(e) => setEditing({ ...editing, lastUpdated: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Summary *</label>
              <textarea
                rows={2}
                className={inputCls}
                value={editing.summary ?? ""}
                onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>
                Full Content * (separate sections with blank lines; start headings with &ldquo;1. &rdquo;)
              </label>
              <textarea
                rows={12}
                className={inputCls}
                value={editing.content ?? ""}
                onChange={(e) => setEditing({ ...editing, content: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className={btnSecondaryCls}>
                Cancel
              </button>
              <button type="button" disabled={busy} onClick={save} className={btnPrimaryCls}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Policy
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ---------------- INQUIRIES INBOX ---------------- */

export function InquiriesTab({
  inquiries,
  setInquiries,
  onNotify,
}: {
  inquiries: AdminInquiryDTO[];
  setInquiries: (v: AdminInquiryDTO[]) => void;
  onNotify: NotifyFn;
}) {
  const [filter, setFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [active, setActive] = useState<AdminInquiryDTO | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);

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
      i.referenceCode.toLowerCase().includes(q)
    );
  });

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
    a.download = `inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(`Exported ${visible.length} inquiries to CSV.`);
  };

  const updateStatus = async (id: number, status: string) => {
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
      if (active?.id === id) setActive({ ...active, status: updated.status });
      onNotify(`Marked as ${status}.`);
    }
  };

  const saveNotes = async () => {
    if (!active) return;
    setSavingNotes(true);
    try {
      const res = await adminFetch(`/api/admin/inquiries/${active.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminNotes: notesDraft }),
      });
      if (res.ok) {
        setInquiries(
          inquiries.map((i) =>
            i.id === active.id ? { ...i, adminNotes: notesDraft } : i
          )
        );
        setActive({ ...active, adminNotes: notesDraft });
        onNotify("Internal notes saved.");
      }
    } finally {
      setSavingNotes(false);
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this inquiry permanently?")) return;
    const res = await adminFetch(`/api/admin/inquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setInquiries(inquiries.filter((i) => i.id !== id));
      if (active?.id === id) setActive(null);
      onNotify("Inquiry deleted.");
    }
  };

  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#0a1f44]">
            Inquiries Inbox ({inquiries.length})
          </h2>
          <p className="text-xs text-slate-500">
            Enquiries, partnership requests, and investment submissions from the Contact page.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={visible.length === 0}
          className={btnSecondaryCls}
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sender, company, ref, subject..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-10 text-sm text-[#0a1f44] focus:border-[#0057d9] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1">
            {["all", "enquiry", "partnership", "investment"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFilter(t)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize transition ${
                  filter === t
                    ? "bg-[#0057d9] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 capitalize focus:border-[#0057d9] focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="read">Read</option>
            <option value="replied">Replied</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-200 p-10 text-center text-sm text-slate-500">
          No messages in this category yet.
        </div>
      ) : (
        <div className="mt-5 divide-y divide-slate-100">
          {visible.map((inq) => (
            <div
              key={inq.id}
              className="flex flex-wrap items-start justify-between gap-4 py-4 hover:bg-sky-50/30"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[10px] font-bold text-[#0057d9] uppercase">
                    {inq.type}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      inq.status === "new"
                        ? "bg-amber-100 text-amber-800"
                        : inq.status === "replied"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {inq.status}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {inq.referenceCode}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    • {formatDate(inq.createdAt)}
                  </span>
                </div>
                <p className="font-display mt-1.5 text-sm font-bold text-[#0a1f44]">
                  {inq.subject}
                </p>
                <p className="text-xs text-slate-600">
                  {inq.fullName} ({inq.email})
                  {inq.company ? ` — ${inq.company}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActive(inq);
                    setNotesDraft(inq.adminNotes ?? "");
                    if (inq.status === "new") updateStatus(inq.id, "read");
                  }}
                  className={btnSecondaryCls}
                >
                  View
                </button>
                <button
                  type="button"
                  onClick={() => remove(inq.id)}
                  className="rounded-xl border border-red-200 px-2.5 py-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {active && (
        <Modal title={active.subject} onClose={() => setActive(null)}>
          <div className="space-y-4 text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-[#0057d9] uppercase">
                {active.type}
              </span>
              <span className="font-mono text-xs text-slate-500">
                {active.referenceCode}
              </span>
              <span className="text-xs text-slate-400">
                {formatDate(active.createdAt)}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 rounded-2xl bg-slate-50 p-4 text-xs sm:grid-cols-2">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#0057d9]" />
                <strong>{active.fullName}</strong> ({active.email})
              </p>
              {active.company && (
                <p className="flex items-center gap-2">
                  <Building2 className="h-3.5 w-3.5 text-[#0057d9]" />
                  {active.company}
                </p>
              )}
              {active.country && (
                <p className="flex items-center gap-2">
                  <Globe className="h-3.5 w-3.5 text-[#0057d9]" />
                  {active.country}
                </p>
              )}
              {active.phone && <p>Phone: {active.phone}</p>}
              {active.productInterest && (
                <p className="sm:col-span-2">
                  <strong>Interest:</strong> {active.productInterest}
                </p>
              )}
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white p-4 whitespace-pre-line text-slate-700">
              {active.message}
            </div>
            <div className="rounded-2xl border border-sky-100 bg-[#f7fbff] p-3.5">
              <label className={labelCls}>Internal Admin Notes (private)</label>
              <textarea
                rows={2}
                className={inputCls}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Add follow-up notes, assigned rep, or quote details..."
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
                  Save Notes
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <div className="flex flex-wrap gap-2">
                {(["new", "read", "replied", "archived"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => updateStatus(active.id, st)}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                      active.status === st
                        ? "bg-emerald-600 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {active.status === st && <CheckCircle2 className="h-3 w-3" />}
                    {st}
                  </button>
                ))}
              </div>
              <a
                href={`mailto:${active.email}?subject=${encodeURIComponent("Re: " + active.subject)}`}
                className={btnPrimaryCls}
              >
                Reply via Email
              </a>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ---------------- REUSABLE MODAL ---------------- */

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0a1f44]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="pb-safe max-h-[92dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border border-sky-100 bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-display text-lg font-extrabold text-[#0a1f44]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
