"use client";

import * as React from "react";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import type { PageRecord } from "@/types/database";

export default function AdminPagesPage() {
  const [pages, setPages] = React.useState<PageRecord[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [savingId, setSavingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/crud/pages")
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (active && ok) setPages(json.data || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateField = (pageId: string, key: string, value: string) => {
    setPages((prev) =>
      prev.map((p) =>
        p.id === pageId ? { ...p, content: { ...p.content, [key]: value } } : p
      )
    );
  };

  const handleSave = async (page: PageRecord) => {
    setSavingId(page.id);
    try {
      const res = await fetch("/api/admin/crud/pages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: page.id,
          title: page.title,
          description: page.description,
          content: page.content,
          status: page.status,
        }),
      });
      if (!res.ok) {
        toast.error("Sayfa güncellenemedi.");
        return;
      }
      toast.success(`"${page.title}" güncellendi.`);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#05192D]">Sayfa İçerikleri</h1>
        <p className="text-sm text-neutral-600">
          Ana sayfa hero, CTA ve Hakkımızda metinlerini düzenleyin.
        </p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-neutral-600">Yükleniyor...</div>
      ) : pages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-950/10 p-10 text-center text-sm text-neutral-600">
          Kayıtlı sayfa bulunamadı. `supabase/seed.sql` dosyasını çalıştırarak varsayılan sayfaları yükleyebilirsiniz.
        </div>
      ) : (
        <div className="space-y-6">
          {pages.map((page) => (
            <div
              key={page.id}
              className="space-y-4 rounded-2xl border border-neutral-950/10 bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-[#05192D]">{page.title}</h2>
                  <p className="font-mono text-xs text-neutral-500">/{page.slug}</p>
                </div>
                <Button
                  size="sm"
                  onClick={() => handleSave(page)}
                  disabled={savingId === page.id}
                >
                  {savingId === page.id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  Kaydet
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {Object.entries(page.content || {}).map(([key, val]) => (
                  <div key={key} className="space-y-1.5">
                    <label className="font-mono text-xs text-neutral-600">{key}</label>
                    {val.length > 90 ? (
                      <Textarea
                        rows={3}
                        value={val}
                        onChange={(e) => updateField(page.id, key, e.target.value)}
                      />
                    ) : (
                      <Input
                        value={val}
                        onChange={(e) => updateField(page.id, key, e.target.value)}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
