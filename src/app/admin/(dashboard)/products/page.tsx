"use client";

import * as React from "react";
import { toast } from "sonner";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ImageUpload } from "@/components/admin/image-upload";
import { slugify } from "@/lib/utils/cn";
import type { Product, ProductLifecycleStatus, PublishStatus } from "@/types/database";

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
        <div>
          <h1 className="text-2xl font-semibold text-[#05192D]">Ürün Yönetimi</h1>
          <p className="text-sm text-neutral-600">
            STONE COUPER yazılım ürünlerini ekleyin, düzenleyin ve yayınlayın.
          </p>
        </div>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" />
          Yeni Ürün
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
        <div className="py-12 text-center text-sm text-neutral-600">Yükleniyor...</div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-950/10 p-10 text-center text-sm text-neutral-600">
          Henüz ürün eklenmemiş.
        </div>
      ) : (
        <div className="divide-y divide-neutral-950/8 rounded-2xl border border-neutral-950/10 bg-white">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium text-[#05192D]">{item.name}</p>
                  <Badge variant={item.status === "published" ? "emerald" : "slate"}>
                    {item.status === "published" ? "Yayında" : "Taslak"}
                  </Badge>
                </div>
                <p className="text-xs text-neutral-600">
                  /{item.slug} • {item.category}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={() => openEdit(item)}>
                  <Pencil className="h-3.5 w-3.5" />
                  Düzenle
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(item.id)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
