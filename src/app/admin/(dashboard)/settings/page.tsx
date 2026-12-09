"use client";

import * as React from "react";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { ImageUpload } from "@/components/admin/image-upload";
import type { SiteSettings } from "@/types/database";

export default function AdminSettingsPage() {
  const [settings, setSettings] = React.useState<SiteSettings | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/admin/crud/site_settings");
        const json = await res.json();
        if (res.ok && json.data?.[0]) {
          setSettings(json.data[0]);
        }
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/crud/site_settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: settings.id,
          site_title: settings.site_title,
          site_description: settings.site_description,
          logo_url: settings.logo_url,
          logo_white_url: settings.logo_white_url,
          contact_email: settings.contact_email,
          contact_phone: settings.contact_phone || "",
          contact_address: settings.contact_address || "",
          footer_text: settings.footer_text,
          social_links: settings.social_links || {},
        }),
      });
      if (!res.ok) {
        toast.error("Ayarlar kaydedilemedi.");
        return;
      }
      toast.success("Genel ayarlar güncellendi.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="py-12 text-center text-sm text-neutral-600">Yükleniyor...</div>;
  }

  if (!settings) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-950/10 p-10 text-center text-sm text-neutral-600">
        Site ayarları kaydı bulunamadı. Lütfen <code className="font-mono">supabase/seed.sql</code> dosyasını çalıştırın.
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#05192D]">Genel Ayarlar</h1>
        <p className="text-sm text-neutral-600">
          Site başlığı, logo, iletişim bilgileri ve sosyal medya bağlantıları.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-neutral-950/10 bg-white p-6">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-neutral-700">Site Başlığı</label>
          <Input
            required
            value={settings.site_title}
            onChange={(e) => setSettings({ ...settings, site_title: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-neutral-700">Site Açıklaması (SEO)</label>
          <Textarea
            required
            rows={2}
            value={settings.site_description}
            onChange={(e) => setSettings({ ...settings, site_description: e.target.value })}
          />
        </div>

        <ImageUpload
          value={settings.logo_white_url}
          onChange={(url) => setSettings({ ...settings, logo_white_url: url })}
          folder="branding"
          label="Koyu Arka Plan Logosu"
        />

        <ImageUpload
          value={settings.logo_url}
          onChange={(url) => setSettings({ ...settings, logo_url: url })}
          folder="branding"
          label="Açık Arka Plan Logosu"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-700">İletişim E-posta</label>
            <Input
              type="email"
              required
              value={settings.contact_email}
              onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-700">İletişim Telefon</label>
            <Input
              value={settings.contact_phone || ""}
              onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-neutral-700">Adres / Konum</label>
          <Input
            value={settings.contact_address || ""}
            onChange={(e) => setSettings({ ...settings, contact_address: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-neutral-700">Footer Açıklaması</label>
          <Textarea
            rows={2}
            value={settings.footer_text}
            onChange={(e) => setSettings({ ...settings, footer_text: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-700">GitHub URL</label>
            <Input
              value={settings.social_links?.github || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  social_links: { ...settings.social_links, github: e.target.value },
                })
              }
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-neutral-700">LinkedIn URL</label>
            <Input
              value={settings.social_links?.linkedin || ""}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  social_links: { ...settings.social_links, linkedin: e.target.value },
                })
              }
            />
          </div>
        </div>
      </div>

      <Button type="submit" disabled={saving}>
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        Ayarları Kaydet
      </Button>
    </form>
  );
}
