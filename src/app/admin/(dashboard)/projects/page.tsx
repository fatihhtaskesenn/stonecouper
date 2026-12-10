"use client";

import * as React from "react";
import { toast } from "sonner";
import { ExternalLink, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ImageUpload } from "@/components/admin/image-upload";
import { slugify } from "@/lib/utils/cn";
import type { Project, PublishStatus } from "@/types/database";

const EMPTY_FORM = {
  id: "",
  title: "",
  slug: "",
  short_description: "",
  content: "",
  category: "Web Uygulaması",
  image_url: "",
  technologiesText: "",
  project_url: "",
  seo_title: "",
  seo_description: "",
  status: "draft" as PublishStatus,
  featured: false,
};

export default function AdminProjectsPage() {
  const [items, setItems] = React.useState<Project[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [editingOpen, setEditingOpen] = React.useState(false);
  const [form, setForm] = React.useState(EMPTY_FORM);

  const loadItems = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/crud/projects");
      const json = await res.json();
      if (res.ok) setItems(json.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/crud/projects")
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...(form.id ? { id: form.id } : {}),
        title: form.title,
        slug: form.slug || slugify(form.title),
        short_description: form.short_description,
        content: form.content,
        category: form.category,
        image_url: form.image_url || null,
        technologies: form.technologiesText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        project_url: form.project_url || null,
        seo_title: form.seo_title || null,
        seo_description: form.seo_description || null,
        status: form.status,
        featured: form.featured,
      };

      const res = await fetch("/api/admin/crud/projects", {
        method: form.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Kaydedilemedi.");
        return;
      }

      toast.success(form.id ? "Proje güncellendi." : "Proje oluşturuldu.");
      setEditingOpen(false);
      await loadItems();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu projeyi silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/crud/projects?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Proje silindi.");
      await loadItems();
    } else {
      toast.error("Silme işlemi başarısız.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#05192D]">Proje Yönetimi</h1>
          <p className="text-sm text-neutral-600">Portfolyo projelerini ekleyin ve yönetin.</p>
        </div>
        <Button
          onClick={() => {
            setForm(EMPTY_FORM);
            setEditingOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Yeni Proje
        </Button>
      </div>

      {editingOpen ? (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-neutral-950/10 bg-white p-6"
        >
          <h2 className="text-lg font-semibold text-[#05192D]">
            {form.id ? "Projeyi Düzenle" : "Yeni Proje"}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">Proje Adı *</label>
              <Input
                required
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    title: e.target.value,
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">Kategori</label>
              <Input
                required
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              />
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
            folder="projects"
            label="Proje Görseli"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">
                Teknolojiler (Virgülle ayırın)
              </label>
              <Input
                value={form.technologiesText}
                onChange={(e) => setForm((f) => ({ ...f, technologiesText: e.target.value }))}
                placeholder="Next.js, TypeScript, Supabase"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">Proje Bağlantısı</label>
              <Input
                value={form.project_url}
                onChange={(e) => setForm((f) => ({ ...f, project_url: e.target.value }))}
                placeholder="https://..."
              />
            </div>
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
          Projeler yükleniyor...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#05192D]/15 bg-white/70 p-12 text-center text-sm text-neutral-500">
          Henüz proje eklenmemiş.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#05192D]/10 bg-white p-5 sm:p-6 shadow-[0_10px_28px_-18px_rgba(5,25,45,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0284C7]/40 hover:shadow-[0_18px_36px_-18px_rgba(5,25,45,0.24)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#05192D] via-[#0284C7] to-[#DEC17A]"
              />

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-md border border-[#05192D]/10 bg-[#F6F5F1] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#05192D]/70">
                    {item.category}
                  </span>
                  <Badge variant={item.status === "published" ? "emerald" : "slate"}>
                    {item.status === "published" ? "Yayında" : "Taslak"}
                  </Badge>
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#05192D] group-hover:text-[#0284C7] transition-colors">
                    {item.title}
                  </h2>
                  <p className="line-clamp-3 text-[13.5px] leading-relaxed text-neutral-600">
                    {item.short_description}
                  </p>
                </div>

                {item.technologies && item.technologies.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#F4F3EF] px-2 py-0.5 text-[11px] font-medium text-[#05192D]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-neutral-950/8 pt-4">
                {item.project_url ? (
                  <a
                    href={item.project_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0284C7] hover:text-[#05192D] transition-colors truncate"
                  >
                    <span>{item.project_url.replace(/^https?:\/\//, "")}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-neutral-400">/{item.slug}</span>
                )}

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setForm({
                        id: item.id,
                        title: item.title,
                        slug: item.slug,
                        short_description: item.short_description,
                        content: item.content,
                        category: item.category,
                        image_url: item.image_url || "",
                        technologiesText: item.technologies.join(", "),
                        project_url: item.project_url || "",
                        seo_title: item.seo_title || "",
                        seo_description: item.seo_description || "",
                        status: item.status,
                        featured: item.featured,
                      });
                      setEditingOpen(true);
                    }}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#05192D]/12 bg-[#F8F7F4] px-3 text-xs font-semibold text-[#05192D] hover:border-[#0284C7]/40 hover:bg-sky-50 hover:text-[#0284C7] transition-colors cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Düzenle
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label="Projeyi sil"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50/70 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
