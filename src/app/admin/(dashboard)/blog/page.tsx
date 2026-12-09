"use client";

import * as React from "react";
import { toast } from "sonner";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ImageUpload } from "@/components/admin/image-upload";
import { formatDate, slugify } from "@/lib/utils/cn";
import type { BlogPost, PublishStatus } from "@/types/database";

const EMPTY_FORM = {
  id: "",
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  category: "Mühendislik",
  tagsText: "",
  cover_image_url: "",
  author_name: "STONE COUPER Ekibi",
  seo_title: "",
  seo_description: "",
  status: "draft" as PublishStatus,
};

export default function AdminBlogPage() {
  const [items, setItems] = React.useState<BlogPost[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [editingOpen, setEditingOpen] = React.useState(false);
  const [form, setForm] = React.useState(EMPTY_FORM);

  const loadItems = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/crud/blog_posts");
      const json = await res.json();
      if (res.ok) setItems(json.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/crud/blog_posts")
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
        excerpt: form.excerpt,
        content: form.content,
        category: form.category,
        tags: form.tagsText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        cover_image_url: form.cover_image_url || null,
        author_name: form.author_name,
        seo_title: form.seo_title || null,
        seo_description: form.seo_description || null,
        status: form.status,
      };

      const res = await fetch("/api/admin/crud/blog_posts", {
        method: form.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Kaydedilemedi.");
        return;
      }

      toast.success(form.id ? "Yazı güncellendi." : "Yazı oluşturuldu.");
      setEditingOpen(false);
      await loadItems();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu yazıyı silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/crud/blog_posts?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Yazı silindi.");
      await loadItems();
    } else {
      toast.error("Silme işlemi başarısız.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#05192D]">Blog Yönetimi</h1>
          <p className="text-sm text-neutral-600">Teknoloji ve mühendislik yazılarını yönetin.</p>
        </div>
        <Button
          onClick={() => {
            setForm(EMPTY_FORM);
            setEditingOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Yeni Yazı
        </Button>
      </div>

      {editingOpen ? (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-neutral-950/10 bg-white p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-neutral-700">Yazı Başlığı *</label>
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
              <label className="text-xs font-medium text-neutral-700">Yazar</label>
              <Input
                value={form.author_name}
                onChange={(e) => setForm((f) => ({ ...f, author_name: e.target.value }))}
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
            <label className="text-xs font-medium text-neutral-700">Özet *</label>
            <Textarea
              required
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-700">İçerik *</label>
            <Textarea
              required
              rows={8}
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
            />
          </div>

          <ImageUpload
            value={form.cover_image_url}
            onChange={(url) => setForm((f) => ({ ...f, cover_image_url: url }))}
            folder="blog"
            label="Kapak Görseli"
          />

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-700">
              Etiketler (Virgülle ayırın)
            </label>
            <Input
              value={form.tagsText}
              onChange={(e) => setForm((f) => ({ ...f, tagsText: e.target.value }))}
              placeholder="nextjs, mimari, typescript"
            />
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
          Henüz blog yazısı eklenmemiş.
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
                  <p className="font-medium text-[#05192D]">{item.title}</p>
                  <Badge variant={item.status === "published" ? "emerald" : "slate"}>
                    {item.status === "published" ? "Yayında" : "Taslak"}
                  </Badge>
                </div>
                <p className="text-xs text-neutral-600">
                  {item.category} • {formatDate(item.published_at || item.created_at)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setForm({
                      id: item.id,
                      title: item.title,
                      slug: item.slug,
                      excerpt: item.excerpt,
                      content: item.content,
                      category: item.category,
                      tagsText: item.tags.join(", "),
                      cover_image_url: item.cover_image_url || "",
                      author_name: item.author_name,
                      seo_title: item.seo_title || "",
                      seo_description: item.seo_description || "",
                      status: item.status,
                    });
                    setEditingOpen(true);
                  }}
                >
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
