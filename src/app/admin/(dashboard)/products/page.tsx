"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Armchair,
  BookOpen,
  Box,
  Building2,
  Car,
  Coffee,
  Dumbbell,
  ExternalLink,
  Flower2,
  GraduationCap,
  HeartHandshake,
  Loader2,
  PawPrint,
  Pencil,
  Plus,
  Refrigerator,
  Scale,
  Scissors,
  Search,
  Shirt,
  ShoppingBag,
  Sparkles,
  Trash2,
  Utensils,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ImageUpload } from "@/components/admin/image-upload";
import { slugify } from "@/lib/utils/cn";
import type { Product, ProductLifecycleStatus, PublishStatus } from "@/types/database";

function ToothIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.5 3.5C5.2 3.5 3.5 5.4 3.5 8c0 2.5 1 4.6 1.7 7 .6 2.1 1.1 5.5 2.5 5.5 1.1 0 1.6-2 2.4-3.7.4-.8 1.1-1.3 1.9-1.3s1.5.5 1.9 1.3c.8 1.7 1.3 3.7 2.4 3.7 1.4 0 1.9-3.4 2.5-5.5.7-2.4 1.7-4.5 1.7-7 0-2.6-1.7-4.5-4-4.5-1.5 0-2.6.6-3.5 1.2-.6.4-1.4.4-2 0-.9-.6-2-1.2-3.5-1.2Z" />
      <path d="M8.5 7.5c.8.6 1.8.9 3.5.9" />
    </svg>
  );
}

const SECTOR_EMBLEMS: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; style: string }
> = {
  giyim: { icon: Shirt, style: "from-sky-50 to-indigo-100 text-indigo-700 border-indigo-200/80" },
  "abiyeci-gelinlik": { icon: ShoppingBag, style: "from-rose-50 to-pink-100 text-rose-700 border-rose-200/80" },
  kuaforler: { icon: Scissors, style: "from-fuchsia-50 to-purple-100 text-purple-700 border-purple-200/80" },
  "dis-hekimi": { icon: ToothIcon, style: "from-cyan-50 to-sky-100 text-sky-700 border-sky-200/80" },
  "guzellik-salonlari": { icon: Sparkles, style: "from-pink-50 to-rose-100 text-pink-700 border-pink-200/80" },
  psikologlar: { icon: HeartHandshake, style: "from-teal-50 to-emerald-100 text-teal-700 border-teal-200/80" },
  cicekciler: { icon: Flower2, style: "from-rose-50 to-red-100 text-rose-600 border-rose-200/80" },
  kafeler: { icon: Coffee, style: "from-amber-50 to-orange-100 text-amber-800 border-amber-200/80" },
  yemekciler: { icon: Utensils, style: "from-orange-50 to-red-100 text-red-700 border-red-200/80" },
  kitapcilar: { icon: BookOpen, style: "from-yellow-50 to-amber-100 text-amber-700 border-amber-200/80" },
  emlakcilar: { icon: Building2, style: "from-blue-50 to-indigo-100 text-blue-700 border-blue-200/80" },
  dershaneler: { icon: GraduationCap, style: "from-violet-50 to-purple-100 text-violet-700 border-violet-200/80" },
  "oto-galeri": { icon: Car, style: "from-slate-100 to-zinc-200 text-slate-800 border-slate-300/80" },
  veteriner: { icon: PawPrint, style: "from-emerald-50 to-green-100 text-emerald-700 border-emerald-200/80" },
  "spor-salonlari": { icon: Dumbbell, style: "from-lime-50 to-emerald-100 text-emerald-800 border-emerald-200/80" },
  teknisyenler: { icon: Wrench, style: "from-sky-50 to-slate-200 text-slate-800 border-slate-300/80" },
  "beyaz-esya": { icon: Refrigerator, style: "from-cyan-50 to-blue-100 text-cyan-800 border-cyan-200/80" },
  mobilyacilar: { icon: Armchair, style: "from-amber-50 to-stone-200 text-amber-900 border-amber-300/80" },
  avukatlar: { icon: Scale, style: "from-amber-50 to-yellow-100 text-stone-800 border-amber-300/80" },
};

const EMPTY_FORM = {
  id: "",
  name: "",
  slug: "",
  short_description: "",
  content: "",
  category: "SaaS",
  product_status: "developing" as ProductLifecycleStatus,
  image_url: "",
  featuresText: "",
  techStackText: "",
  usedByText: "",
  external_url: "",
  seo_title: "",
  seo_description: "",
  status: "draft" as PublishStatus,
  featured: false,
};

export default function AdminProductsPage() {
  const [items, setItems] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [editingOpen, setEditingOpen] = React.useState(false);
  const [form, setForm] = React.useState(EMPTY_FORM);
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredItems = React.useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    if (!q) return items;
    return items.filter((item) =>
      [item.name, item.slug, item.category, item.short_description]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("tr-TR")
        .includes(q)
    );
  }, [items, searchQuery]);

  const loadItems = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/crud/products");
      const json = await res.json();
      if (res.ok) setItems(json.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/crud/products")
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (active && ok) setItems(json.data || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const openNew = () => {
    setForm(EMPTY_FORM);
    setEditingOpen(true);
  };

  const openEdit = (item: Product) => {
    setForm({
      id: item.id,
      name: item.name,
      slug: item.slug,
      short_description: item.short_description,
      content: item.content,
      category: item.category,
      product_status: item.product_status,
      image_url: item.image_url || "",
      featuresText: item.features.join("\n"),
      techStackText: item.tech_stack.join(", "),
      usedByText: (item.used_by || []).join(", "),
      external_url: item.external_url || "",
      seo_title: item.seo_title || "",
      seo_description: item.seo_description || "",
      status: item.status,
      featured: item.featured,
    });
    setEditingOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...(form.id ? { id: form.id } : {}),
        name: form.name,
        slug: form.slug || slugify(form.name),
        short_description: form.short_description,
        content: form.content,
        category: form.category,
        product_status: form.product_status,
        image_url: form.image_url || null,
        features: form.featuresText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        tech_stack: form.techStackText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        used_by: form.usedByText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        external_url: form.external_url || null,
        seo_title: form.seo_title || null,
        seo_description: form.seo_description || null,
        status: form.status,
        featured: form.featured,
      };

      const res = await fetch("/api/admin/crud/products", {
        method: form.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Kaydedilemedi.");
        return;
      }

      toast.success(form.id ? "Ürün güncellendi." : "Ürün oluşturuldu.");
      setEditingOpen(false);
      await loadItems();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu ürünü silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/crud/products?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Ürün silindi.");
      await loadItems();
    } else {
      toast.error("Silme işlemi başarısız.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ürün veya sektör ara..."
              className="h-10 w-full rounded-xl border border-[#05192D]/12 bg-white pl-9 pr-3 text-xs text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
            />
          </div>
          <span className="hidden sm:inline-flex shrink-0 items-center rounded-lg border border-[#05192D]/10 bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#05192D]">
            {filteredItems.length} Ürün
          </span>
        </div>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" />
          Yeni Ürün Ekle
        </Button>
      </div>

      {editingOpen ? (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-neutral-950/10 bg-white p-6"
        >
          <h2 className="text-lg font-semibold text-[#05192D]">
            {form.id ? "Ürünü Düzenle" : "Yeni Ürün Oluştur"}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">Ürün Adı *</label>
              <Input
                required
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    name: e.target.value,
                    slug: f.id ? f.slug : slugify(e.target.value),
                  }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">Slug *</label>
              <Input
                required
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: slugify(e.target.value) }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">Kategori</label>
              <Input
                required
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">Ürün Yaşam Döngüsü</label>
              <select
                value={form.product_status}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    product_status: e.target.value as ProductLifecycleStatus,
                  }))
                }
                className="flex h-10 w-full rounded-lg border border-neutral-950/10 bg-white px-3 text-sm text-[#05192D]"
              >
                <option value="live">Yayında</option>
                <option value="developing">Geliştirme Aşamasında</option>
                <option value="coming_soon">Yakında</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">Yayın Durumu</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm((f) => ({ ...f, status: e.target.value as PublishStatus }))
                }
                className="flex h-10 w-full rounded-lg border border-neutral-950/10 bg-white px-3 text-sm text-[#05192D]"
              >
                <option value="draft">Taslak</option>
                <option value="published">Yayında</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-700">Kısa Açıklama *</label>
            <Textarea
              required
              rows={2}
              value={form.short_description}
              onChange={(e) => setForm((f) => ({ ...f, short_description: e.target.value }))}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-700">Detaylı İçerik</label>
            <Textarea
              rows={4}
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
            />
          </div>

          <ImageUpload
            value={form.image_url}
            onChange={(url) => setForm((f) => ({ ...f, image_url: url }))}
            folder="products"
            label="Ürün Görseli"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">
                Özellikler (Her satıra bir özellik)
              </label>
              <Textarea
                rows={3}
                value={form.featuresText}
                onChange={(e) => setForm((f) => ({ ...f, featuresText: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">
                Teknolojiler (Virgülle ayırın)
              </label>
              <Input
                value={form.techStackText}
                onChange={(e) => setForm((f) => ({ ...f, techStackText: e.target.value }))}
                placeholder="Next.js, PostgreSQL, Supabase"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-700">
              Kullananlar / Kurumlar (Virgülle ayırın)
            </label>
            <Input
              value={form.usedByText}
              onChange={(e) => setForm((f) => ({ ...f, usedByText: e.target.value }))}
              placeholder="Örn: Firma A, Kurum B"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">SEO Başlık</label>
              <Input
                value={form.seo_title}
                onChange={(e) => setForm((f) => ({ ...f, seo_title: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">SEO Açıklama</label>
              <Input
                value={form.seo_description}
                onChange={(e) => setForm((f) => ({ ...f, seo_description: e.target.value }))}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              id="featured-prod"
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
            />
            <label htmlFor="featured-prod" className="text-xs text-neutral-700">
              Ana sayfada öne çıkar
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Kaydet
            </Button>
            <Button type="button" variant="outline" onClick={() => setEditingOpen(false)}>
              İptal
            </Button>
          </div>
        </form>
      ) : null}

      {loading ? (
        <div className="rounded-2xl border border-[#05192D]/8 bg-white py-14 text-center text-sm text-neutral-500">
          Ürünler yükleniyor...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#05192D]/15 bg-white/70 p-12 text-center text-sm text-neutral-500">
          Eşleşen ürün bulunamadı.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => {
            const previewHref = item.external_url || `/services/${item.slug}`;
            const isExternal = previewHref.startsWith("http");
            const emblem = SECTOR_EMBLEMS[item.slug] ?? {
              icon: Box,
              style: "from-slate-50 to-sky-100 text-[#05192D] border-slate-200/80",
            };
            const SectorIcon = emblem.icon;

            return (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#05192D]/10 bg-white p-5 shadow-[0_8px_24px_-16px_rgba(5,25,45,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0284C7]/40 hover:shadow-[0_18px_36px_-18px_rgba(5,25,45,0.22)]"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_4px_10px_rgba(5,25,45,0.08)] transition-transform duration-300 group-hover:scale-105 ${emblem.style}`}
                      >
                        <SectorIcon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h2 className="font-[family-name:var(--font-display)] text-[15.5px] font-bold tracking-tight text-[#05192D] leading-snug group-hover:text-[#0284C7] transition-colors">
                          {item.name.replace(/\s+Sistemi$/, "")}
                        </h2>
                        <span className="font-mono text-[11px] text-neutral-400">
                          /{item.slug}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.featured ? (
                        <span
                          title="Öne Çıkan"
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#DEC17A]/50 bg-[#FDF9EE] text-[#9A6E14]"
                        >
                          <Sparkles className="h-3 w-3" />
                        </span>
                      ) : null}
                      <Badge variant={item.status === "published" ? "emerald" : "slate"}>
                        {item.status === "published" ? "Yayında" : "Taslak"}
                      </Badge>
                    </div>
                  </div>

                  <p className="line-clamp-2 text-[13px] leading-relaxed text-neutral-600">
                    {item.short_description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-neutral-950/8 pt-3.5">
                  <a
                    href={previewHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#05192D] transition-colors truncate"
                  >
                    <span>{isExternal ? "Canlı Demo" : "Sayfayı Aç"}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#05192D]/12 bg-[#F8F7F4] px-3 text-xs font-semibold text-[#05192D] hover:border-[#0284C7]/40 hover:bg-sky-50 hover:text-[#0284C7] transition-colors cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Düzenle
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label="Ürünü sil"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50/70 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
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
  );
}
