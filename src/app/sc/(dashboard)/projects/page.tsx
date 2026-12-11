"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Check,
  ChevronDown,
  ExternalLink,
  Globe,
  Loader2,
  Monitor,
  Pencil,
  Plus,
  Search,
  Smartphone,
  Trash2,
  Upload,
  Wand2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DeviceShowcase } from "@/components/site/computer-screen";
import { SECTOR_META_LIST } from "@/lib/content/sectors";
import { cn, slugify } from "@/lib/utils/cn";
import type { Project, PublishStatus } from "@/types/database";

const PHONE_IMAGE_PREFIX = "PHONE_IMAGE:";

function extractPhoneImage(content: string | null | undefined): string {
  if (!content) return "";
  const match = content.match(/^PHONE_IMAGE:\s*(.+)$/m);
  return match?.[1]?.trim() ?? "";
}

function stripPhoneImageLine(content: string | null | undefined): string {
  if (!content) return "";
  return content.replace(/^PHONE_IMAGE:\s*.+$/gm, "").trim();
}

const FIXED_FEATURE = "Kurumsal Vitrin";

function getSectorFeatureChips(sectorName: string): {
  options: string[];
  defaults: string[];
} {
  const s = sectorName.toLocaleLowerCase("tr-TR");

  if (s.includes("diş")) {
    return {
      options: [
        FIXED_FEATURE,
        "Hekim & Ünit Randevu",
        "Hasta Kartı & Tedavi",
        "Taksitli Cari & Ciro",
        "SMS Hatırlatma",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Hekim & Ünit Randevu", "Hasta Kartı & Tedavi", "Taksitli Cari & Ciro"],
    };
  }
  if (s.includes("kuaför") || s.includes("güzellik")) {
    return {
      options: [
        FIXED_FEATURE,
        "Online Randevu",
        "Personel & Prim Takibi",
        "Seans & Paket Takibi",
        "Ciro Takibi",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Online Randevu", "Ciro Takibi", "Özel Yönetim Paneli"],
    };
  }
  if (s.includes("giyim") || s.includes("kitap") || s.includes("beyaz eşya") || s.includes("optik")) {
    return {
      options: [
        FIXED_FEATURE,
        "Komisyonsuz E-Ticaret",
        "Pazaryeri Entegrasyonu",
        "Stok & Barkod Takibi",
        "Ciro & Ön Muhasebe",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Komisyonsuz E-Ticaret", "Stok & Barkod Takibi", "Ciro & Ön Muhasebe"],
    };
  }
  if (s.includes("kafe") || s.includes("restoran") || s.includes("pastane")) {
    return {
      options: [
        FIXED_FEATURE,
        "Dijital QR Menü",
        "Online Sipariş",
        "Masa & Mutfak Ekranı",
        "Reçete Stok & Ciro",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Dijital QR Menü", "Online Sipariş", "Reçete Stok & Ciro"],
    };
  }
  if (s.includes("dershane") || s.includes("sürücü") || s.includes("kreş")) {
    return {
      options: [
        FIXED_FEATURE,
        "Online Ön Kayıt",
        "Öğrenci & Veli Portalı",
        "Yoklama & Sınav Takibi",
        "Taksit & Ciro Muhasebesi",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Online Ön Kayıt", "Öğrenci & Veli Portalı", "Taksit & Ciro Muhasebesi"],
    };
  }
  if (s.includes("emlak") || s.includes("mimarlık") || s.includes("inşaat")) {
    return {
      options: [
        FIXED_FEATURE,
        "Portföy & Proje Galerisi",
        "Haritalı İlan / Keşif",
        "Şantiye & Hakediş Takibi",
        "Komisyon & Cari Ciro",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Portföy & Proje Galerisi", "Komisyon & Cari Ciro", "Özel Yönetim Paneli"],
    };
  }
  if (s.includes("avukat") || s.includes("hukuk")) {
    return {
      options: [
        FIXED_FEATURE,
        "Danışma Randevusu",
        "Dava & İcra Arşivi",
        "Duruşma Hatırlatma",
        "Vekalet & Büro Cari",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Danışma Randevusu", "Dava & İcra Arşivi", "Vekalet & Büro Cari"],
    };
  }
  if (s.includes("halı") || s.includes("kuru temizleme")) {
    return {
      options: [
        FIXED_FEATURE,
        "Online Alım Talebi",
        "Barkodlu Aşama Takibi",
        "Servis Rota & SMS",
        "Günlük Kasa & Ciro",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Online Alım Talebi", "Barkodlu Aşama Takibi", "Günlük Kasa & Ciro"],
    };
  }
  if (s.includes("kuyumcu")) {
    return {
      options: [
        FIXED_FEATURE,
        "Mücevher Koleksiyonu",
        "Gram & Ayar Barkod Stoğu",
        "Canlı Kur Muhasebesi",
        "VIP Mağaza Randevusu",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Mücevher Koleksiyonu", "Gram & Ayar Barkod Stoğu", "Canlı Kur Muhasebesi"],
    };
  }
  if (s.includes("otel") || s.includes("organizasyon") || s.includes("fotoğraf")) {
    return {
      options: [
        FIXED_FEATURE,
        "Tarih & Rezervasyon",
        "Çakışmasız Takvim",
        "Kapora & Taksit Takibi",
        "Galeri & Paket Vitrini",
        "Ciro Muhasebesi",
      ],
      defaults: [FIXED_FEATURE, "Tarih & Rezervasyon", "Kapora & Taksit Takibi", "Ciro Muhasebesi"],
    };
  }
  if (s.includes("psikolog") || s.includes("diyetisyen") || s.includes("fizyo") || s.includes("veteriner") || s.includes("spor")) {
    return {
      options: [
        FIXED_FEATURE,
        "Online Seans Randevusu",
        "Danışan / Üye Takibi",
        "Paket & SMS Hatırlatma",
        "Klinik Ciro Muhasebesi",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Online Seans Randevusu", "Danışan / Üye Takibi", "Klinik Ciro Muhasebesi"],
    };
  }
  if (s.includes("mobilya") || s.includes("perde") || s.includes("abiye")) {
    return {
      options: [
        FIXED_FEATURE,
        "Dijital Showroom",
        "Ölçü & Atölye Takibi",
        "Prova / Keşif Randevusu",
        "Kapora & Taksit Cirosu",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Dijital Showroom", "Ölçü & Atölye Takibi", "Kapora & Taksit Cirosu"],
    };
  }
  if (s.includes("oto") || s.includes("teknisyen") || s.includes("nakliye")) {
    return {
      options: [
        FIXED_FEATURE,
        "Online Randevu / Teklif",
        "Servis & Sefer Takvimi",
        "Parça & Masraf Takibi",
        "Günlük Kasa & Ciro",
        "Özel Yönetim Paneli",
      ],
      defaults: [FIXED_FEATURE, "Online Randevu / Teklif", "Servis & Sefer Takvimi", "Günlük Kasa & Ciro"],
    };
  }

  return {
    options: [
      FIXED_FEATURE,
      "Online Sipariş / Randevu",
      "Stok & Operasyon Takibi",
      "Günlük Kasa & Ciro",
      "SMS Bildirim Sistemi",
      "Özel Yönetim Paneli",
    ],
    defaults: [FIXED_FEATURE, "Online Sipariş / Randevu", "Stok & Operasyon Takibi", "Günlük Kasa & Ciro"],
  };
}

function buildAutoProjectCopy(sectorName: string, projectTitle: string) {
  const cleanSector = sectorName.trim() || "İşletme";
  const cleanTitle = projectTitle.trim();
  const meta = SECTOR_META_LIST.find((s) => s.sector === cleanSector);
  const baseDesc = meta
    ? meta.description
    : `${cleanSector} sektörü için modern dijital vitrin, operasyon/randevu akışı, günlük ciro takibi ve kişiye özel yönetim paneli.`;

  const short_description = cleanTitle
    ? `${cleanTitle} markasına özel geliştirilen dijital platform: ${baseDesc}`
    : baseDesc;

  const chips = getSectorFeatureChips(cleanSector);

  return {
    slug: slugify(cleanTitle || cleanSector),
    short_description: short_description.slice(0, 380),
    technologiesText: chips.defaults.join(", "),
    seo_title: `${cleanTitle || cleanSector} — ${cleanSector} | Stone Couper`,
    seo_description: short_description.slice(0, 300),
  };
}

const EMPTY_FORM = {
  id: "",
  sector: SECTOR_META_LIST[2]?.sector ?? "Kuaförler",
  title: "",
  project_url: "",
  pc_image_url: "",
  phone_image_url: "",
  slug: "",
  short_description: "",
  technologiesText: "Kurumsal Vitrin, Online Randevu, Ciro Takibi, Özel Yönetim Paneli",
  seo_title: "",
  seo_description: "",
  status: "published" as PublishStatus,
  featured: true,
};

function ScreenImagePicker({
  label,
  hint,
  icon,
  folder,
  value,
  onChange,
  aspect,
}: {
  label: string;
  hint: string;
  icon: "pc" | "phone";
  folder: string;
  value: string;
  onChange: (url: string) => void;
  aspect: "pc" | "phone";
}) {
  const [uploading, setUploading] = React.useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Görsel yüklenemedi.");
        return;
      }
      onChange(data.url);
      toast.success(`${label} yüklendi.`);
    } catch {
      toast.error("Yükleme sırasında hata oluştu.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="rounded-xl border border-[#05192D]/10 bg-[#FAF9F6] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0284C7]/25 bg-sky-50 text-[#0284C7]">
            {icon === "pc" ? (
              <Monitor className="h-4 w-4" />
            ) : (
              <Smartphone className="h-4 w-4" />
            )}
          </span>
          <div>
            <p className="text-xs font-bold text-[#05192D]">{label}</p>
            <p className="text-[11px] text-neutral-500">{hint}</p>
          </div>
        </div>

        <label className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#05192D]/15 bg-white px-3 text-xs font-semibold text-[#05192D] hover:border-[#0284C7]/45 hover:text-[#0284C7] transition-colors">
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Upload className="h-3.5 w-3.5" />
          )}
          <span>{uploading ? "Yükleniyor..." : "Görsel Seç"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/images/showcase/... veya https://..."
        className="font-mono text-xs bg-white"
      />

      {value ? (
        <div className="flex items-center justify-center rounded-xl border border-[#05192D]/10 bg-white p-3">
          <div
            className={
              aspect === "pc"
                ? "w-full max-w-[260px] aspect-[16/10] overflow-hidden rounded-lg border-4 border-[#0b0d11] bg-white shadow-md"
                : "w-[88px] aspect-[9/19] overflow-hidden rounded-[14px] border-[3px] border-[#0b0d11] bg-white shadow-md"
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt={label}
              className="block w-full h-full object-cover object-top"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function AdminProjectsPage() {
  const [items, setItems] = React.useState<Project[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [editingOpen, setEditingOpen] = React.useState(false);
  const [form, setForm] = React.useState(EMPTY_FORM);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sectorPickerOpen, setSectorPickerOpen] = React.useState(false);
  const [sectorSearch, setSectorSearch] = React.useState("");
  const [customFeatureInput, setCustomFeatureInput] = React.useState("");
  const sectorPickerRef = React.useRef<HTMLDivElement>(null);
  const manualFieldsRef = React.useRef<Set<string>>(new Set());
  const formRef = React.useRef<HTMLFormElement>(null);

  React.useEffect(() => {
    if (!sectorPickerOpen) return;
    const onDown = (e: MouseEvent) => {
      if (
        sectorPickerRef.current &&
        !sectorPickerRef.current.contains(e.target as Node)
      ) {
        setSectorPickerOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [sectorPickerOpen]);

  const filteredSectors = React.useMemo(() => {
    const q = sectorSearch.trim().toLocaleLowerCase("tr-TR");
    if (!q) return SECTOR_META_LIST;
    return SECTOR_META_LIST.filter((s) =>
      s.sector.toLocaleLowerCase("tr-TR").includes(q)
    );
  }, [sectorSearch]);

  const loadItems = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/crud/projects", { cache: "no-store" });
      const json = await res.json();
      if (res.ok) setItems(json.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/crud/projects", { cache: "no-store" })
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

  const filteredItems = React.useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    if (!q) return items;
    return items.filter((item) =>
      [item.title, item.category, item.project_url, item.short_description]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("tr-TR")
        .includes(q)
    );
  }, [items, searchQuery]);

  const applyAutoFill = (
    sector: string,
    title: string,
    forceSectorCopy = false
  ) => {
    const auto = buildAutoProjectCopy(sector, title);
    const manual = manualFieldsRef.current;
    if (forceSectorCopy) {
      manual.delete("short_description");
      manual.delete("technologiesText");
    }
    setForm((prev) => ({
      ...prev,
      sector,
      title,
      slug: manual.has("slug") ? prev.slug : auto.slug,
      short_description: manual.has("short_description")
        ? prev.short_description
        : auto.short_description,
      technologiesText: manual.has("technologiesText")
        ? prev.technologiesText
        : auto.technologiesText,
      seo_title: manual.has("seo_title") ? prev.seo_title : auto.seo_title,
      seo_description: manual.has("seo_description")
        ? prev.seo_description
        : auto.seo_description,
    }));
  };

  const openNew = () => {
    manualFieldsRef.current = new Set();
    const defaultSector = SECTOR_META_LIST[2]?.sector ?? "Kuaförler";
    const auto = buildAutoProjectCopy(defaultSector, "");
    setForm({
      ...EMPTY_FORM,
      sector: defaultSector,
      short_description: auto.short_description,
      technologiesText: auto.technologiesText,
    });
    setEditingOpen(true);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const openEdit = (item: Project) => {
    manualFieldsRef.current = new Set([
      "slug",
      "short_description",
      "technologiesText",
      "seo_title",
      "seo_description",
    ]);
    setForm({
      id: item.id,
      sector: item.category || "Kuaförler",
      title: item.title,
      project_url: item.project_url || "",
      pc_image_url: item.image_url || "",
      phone_image_url: extractPhoneImage(item.content),
      slug: item.slug,
      short_description: item.short_description,
      technologiesText: (item.technologies || []).join(", "),
      seo_title: item.seo_title || "",
      seo_description: item.seo_description || "",
      status: item.status,
      featured: item.featured,
    });
    setEditingOpen(true);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.title.trim().length < 2) {
      toast.error("Lütfen yayınlanan proje adını girin.");
      return;
    }

    const auto = buildAutoProjectCopy(form.sector, form.title);
    const rawSlug = slugify(form.slug.trim() || auto.slug || form.title);
    const finalSlug = rawSlug.length >= 2 ? rawSlug : `proje-${Date.now()}`;
    const finalShort = (form.short_description.trim() || auto.short_description).slice(
      0,
      390
    );

    const existingExtraContent = "";
    const contentLines = [
      form.phone_image_url.trim()
        ? `${PHONE_IMAGE_PREFIX} ${form.phone_image_url.trim()}`
        : "",
      existingExtraContent,
    ].filter(Boolean);

    setSaving(true);
    try {
      const payload = {
        ...(form.id ? { id: form.id } : {}),
        title: form.title.trim().slice(0, 145),
        slug: finalSlug,
        short_description:
          finalShort.length >= 10
            ? finalShort
            : `${form.title.trim()} için geliştirilen kurumsal web ve yönetim sistemi.`,
        content: contentLines.join("\n"),
        category: form.sector.trim() || "Genel",
        image_url: form.pc_image_url.trim() || null,
        technologies: (form.technologiesText || auto.technologiesText)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        project_url: form.project_url.trim() || null,
        seo_title: (form.seo_title.trim() || auto.seo_title).slice(0, 155),
        seo_description: (form.seo_description.trim() || auto.seo_description).slice(
          0,
          310
        ),
        status: "published" as PublishStatus,
        featured: true,
      };

      const res = await fetch("/api/admin/crud/projects", {
        method: form.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Proje kaydedilemedi.");
        return;
      }

      if (json.data) {
        setItems((prev) => {
          const exists = prev.some((p) => p.id === json.data.id);
          return exists
            ? prev.map((p) => (p.id === json.data.id ? json.data : p))
            : [json.data, ...prev];
        });
      }

      toast.success(
        form.id
          ? "Proje güncellendi."
          : "Yeni proje eklendi ve Yaptığımız İşler vitrinine yayınlandı!"
      );
      setEditingOpen(false);
      await loadItems();
    } catch {
      toast.error("Kayıt sırasında bağlantı hatası oluştu.");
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
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Proje veya sektör ara..."
              className="h-10 w-full rounded-xl border border-[#05192D]/12 bg-white pl-9 pr-3 text-xs text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
            />
          </div>
          <span className="hidden sm:inline-flex shrink-0 items-center rounded-lg border border-[#05192D]/10 bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#05192D]">
            {filteredItems.length} Proje
          </span>
        </div>

        <Button onClick={openNew}>
          <Plus className="h-4 w-4" />
          Yeni Proje Ekle
        </Button>
      </div>

      {/* Add / Edit Dual-Screen Project Form */}
      {editingOpen ? (
        <form
          ref={formRef}
          onSubmit={handleSave}
          className="rounded-2xl border border-[#05192D]/12 bg-white p-5 sm:p-6 shadow-[0_18px_40px_-20px_rgba(5,25,45,0.2)] space-y-6"
        >
          <div className="flex items-center justify-between gap-3 border-b border-neutral-950/8 pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0284C7]/25 bg-sky-50 text-[#0284C7]">
                <Wand2 className="h-4.5 w-4.5" />
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#05192D]">
                  {form.id ? "Projeyi Düzenle" : "Yeni Referans Proje Ekle"}
                </h2>
                <p className="text-xs text-neutral-500">
                  Meslek grubu, proje adı, canlı link ve 2 ekran görselini (PC + Telefon) ekleyin — diğer tüm alanlar otomatik hazırlanır.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setEditingOpen(false)}
              aria-label="Kapat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-[#05192D] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Primary 3 Fields: Searchable Sector Picker + Project Title + Live URL */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div ref={sectorPickerRef} className="relative space-y-1.5">
              <label className="text-xs font-bold text-[#05192D]">
                1. Meslek Grubu <span className="text-[#0284C7]">*</span>
              </label>
              <button
                type="button"
                onClick={() => setSectorPickerOpen((v) => !v)}
                className="flex h-10 w-full items-center justify-between gap-2 rounded-xl border border-[#05192D]/15 bg-white px-3 text-sm font-medium text-[#05192D] hover:border-[#0284C7]/50 focus:border-[#0284C7] focus:outline-none cursor-pointer"
              >
                <span className="truncate">{form.sector}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-neutral-400 transition-transform",
                    sectorPickerOpen && "rotate-180 text-[#0284C7]"
                  )}
                />
              </button>

              {sectorPickerOpen ? (
                <div className="absolute left-0 right-0 top-full z-40 mt-1.5 overflow-hidden rounded-xl border border-[#05192D]/15 bg-white shadow-xl">
                  <div className="border-b border-neutral-950/8 p-2">
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400" />
                      <input
                        type="text"
                        autoFocus
                        value={sectorSearch}
                        onChange={(e) => setSectorSearch(e.target.value)}
                        placeholder="Meslek grubu ara..."
                        className="h-8 w-full rounded-lg border border-[#05192D]/12 bg-[#F8F7F4] pl-8 pr-2.5 text-xs text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="max-h-56 overflow-y-auto p-1">
                    {filteredSectors.length === 0 ? (
                      <p className="px-3 py-3 text-center text-xs text-neutral-400">
                        Eşleşen meslek grubu yok
                      </p>
                    ) : (
                      filteredSectors.map((s) => {
                        const isSelected = s.sector === form.sector;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              applyAutoFill(s.sector, form.title, true);
                              setSectorPickerOpen(false);
                              setSectorSearch("");
                            }}
                            className={cn(
                              "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                              isSelected
                                ? "bg-sky-50 font-semibold text-[#0284C7]"
                                : "text-[#05192D] hover:bg-[#F4F3EF]"
                            )}
                          >
                            <span className="truncate">{s.sector}</span>
                            {isSelected ? (
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                            ) : null}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#05192D]">
                2. Yayınlanan Proje Adı <span className="text-[#0284C7]">*</span>
              </label>
              <Input
                required
                value={form.title}
                onChange={(e) => applyAutoFill(form.sector, e.target.value)}
                placeholder="Örn: Stone Couper Yazılım Şirketi"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#05192D]">
                3. Canlı Site Linki <span className="text-[#0284C7]">*</span>
              </label>
              <div className="relative">
                <Globe className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0284C7]" />
                <Input
                  value={form.project_url}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, project_url: e.target.value }))
                  }
                  placeholder="https://www.isletmeadi.com"
                  className="pl-9 font-mono text-xs"
                />
              </div>
            </div>
          </div>

          {/* Dual Screen Image Uploads: PC + Phone */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ScreenImagePicker
              label="Bilgisayar Ekranı Görseli (PC)"
              hint="Tam sayfa dikey ekran görüntüsü (yukarı-aşağı kayar)"
              icon="pc"
              folder="projects-pc"
              aspect="pc"
              value={form.pc_image_url}
              onChange={(url) => setForm((f) => ({ ...f, pc_image_url: url }))}
            />
            <ScreenImagePicker
              label="Telefon Ekranı Görseli (Mobil)"
              hint="Mobil tam sayfa ekran görüntüsü (telefonda kayar)"
              icon="phone"
              folder="projects-phone"
              aspect="phone"
              value={form.phone_image_url}
              onChange={(url) => setForm((f) => ({ ...f, phone_image_url: url }))}
            />
          </div>

          {/* Live 1:1 Site Showcase Preview (shown once PC or Phone screenshot is added) */}
          {form.pc_image_url || form.phone_image_url ? (
            <div className="rounded-2xl border border-[#143528]/20 bg-gradient-to-br from-[#F7F6F2] via-white to-[#F2F1EC] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#143528]">
                  Canlı Sitede Nasıl Görünecek? (Anlık Önizleme)
                </span>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  Kayan Çift Ekran
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <DeviceShowcase
                    imageUrl={form.pc_image_url || "/images/showcase/aspc.webp"}
                    phoneImageUrl={
                      form.phone_image_url || "/images/showcase/astel.webp"
                    }
                    title={form.title || "Stone Couper Yazılım Şirketi"}
                    subtitle={
                      form.project_url.replace(/^https?:\/\//, "") || form.sector
                    }
                  />
                </div>
                <div className="lg:col-span-5 space-y-3">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                    — {form.sector}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#05192D]">
                    {form.title || "Stone Couper Yazılım Şirketi"}
                  </h3>
                  {form.project_url ? (
                    <p className="font-mono text-xs font-semibold text-[#0284C7]">
                      {form.project_url.replace(/^https?:\/\//, "")} ↗
                    </p>
                  ) : null}
                  <p className="text-xs leading-relaxed text-neutral-600">
                    {form.short_description}
                  </p>
                  <div className="grid grid-cols-2 gap-2 border-t border-neutral-950/10 pt-3">
                    {form.technologiesText
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean)
                      .slice(0, 4)
                      .map((tech) => (
                        <span
                          key={tech}
                          className="flex items-center gap-1.5 text-[11.5px] font-medium text-[#05192D]"
                        >
                          <span className="h-1 w-1 rounded-full bg-[#05192D]/40 shrink-0" />
                          {tech}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* Auto-Filled Editable Fields (No status dropdown — publishes immediately) */}
          <div className="rounded-xl border border-[#05192D]/8 bg-[#FAF9F6] p-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#143528]">
                Otomatik Doldurulan Detaylar (İsterseniz Revize Edebilirsiniz)
              </span>
              <span className="font-mono text-[11px] text-neutral-400">
                /{form.slug || "proje-slug"}
              </span>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#05192D]">
                Proje Açıklaması
              </label>
              <Textarea
                rows={2}
                value={form.short_description}
                onChange={(e) => {
                  manualFieldsRef.current.add("short_description");
                  setForm((f) => ({ ...f, short_description: e.target.value }));
                }}
              />
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label className="text-xs font-semibold text-[#05192D]">
                  Özellik Etiketleri
                </label>
                <span className="text-[11px] text-neutral-500">
                  Hazır kutulara basarak seçip kaldırabilir veya aşağıdan ekstra ekleyebilirsiniz
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(() => {
                  const chipConfig = getSectorFeatureChips(form.sector);
                  const selectedList = form.technologiesText
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean);
                  const activeSet = new Set(selectedList);
                  const allOptions = Array.from(
                    new Set([...chipConfig.options, ...selectedList])
                  );

                  return allOptions.map((chip) => {
                    const isSelected = activeSet.has(chip);
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => {
                          manualFieldsRef.current.add("technologiesText");
                          const next = new Set(activeSet);
                          if (next.has(chip)) next.delete(chip);
                          else next.add(chip);
                          setForm((f) => ({
                            ...f,
                            technologiesText: Array.from(next).join(", "),
                          }));
                        }}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer",
                          isSelected
                            ? "border-[#0284C7] bg-[#0284C7] text-white shadow-xs"
                            : "border-[#05192D]/15 bg-white text-[#05192D] hover:border-[#0284C7]/50"
                        )}
                      >
                        <Check
                          className={cn(
                            "h-3.5 w-3.5 shrink-0",
                            isSelected ? "opacity-100" : "opacity-25"
                          )}
                        />
                        <span>{chip}</span>
                      </button>
                    );
                  });
                })()}
              </div>

              <div className="flex items-center gap-2 pt-0.5">
                <Input
                  value={customFeatureInput}
                  onChange={(e) => setCustomFeatureInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter") return;
                    e.preventDefault();
                    const trimmed = customFeatureInput.trim();
                    if (!trimmed) return;
                    manualFieldsRef.current.add("technologiesText");
                    const curr = form.technologiesText
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean);
                    if (!curr.includes(trimmed)) {
                      setForm((f) => ({
                        ...f,
                        technologiesText: [...curr, trimmed].join(", "),
                      }));
                    }
                    setCustomFeatureInput("");
                  }}
                  placeholder="Ekstra özellik ekle (Örn: E-Fatura Entegrasyonu)..."
                  className="bg-white text-xs h-9"
                />
                <button
                  type="button"
                  onClick={() => {
                    const trimmed = customFeatureInput.trim();
                    if (!trimmed) return;
                    manualFieldsRef.current.add("technologiesText");
                    const curr = form.technologiesText
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean);
                    if (!curr.includes(trimmed)) {
                      setForm((f) => ({
                        ...f,
                        technologiesText: [...curr, trimmed].join(", "),
                      }));
                    }
                    setCustomFeatureInput("");
                  }}
                  className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-[#05192D]/15 bg-white px-3.5 text-xs font-semibold text-[#05192D] hover:border-[#0284C7]/45 hover:text-[#0284C7] transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Ekle
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button type="submit" disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {form.id ? "Değişiklikleri Kaydet" : "Projeyi Yayınla"}
            </Button>
            <Button type="button" variant="outline" onClick={() => setEditingOpen(false)}>
              İptal
            </Button>
          </div>
        </form>
      ) : null}

      {/* Dual-Screen Project Cards Grid */}
      {loading ? (
        <div className="rounded-2xl border border-[#05192D]/8 bg-white py-14 text-center text-sm text-neutral-500">
          Projeler yükleniyor...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#05192D]/15 bg-white/70 p-12 text-center text-sm text-neutral-500">
          Henüz proje bulunmuyor.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredItems.map((item) => {
            const pcImg = item.image_url || "/images/showcase/aspc.webp";
            const phoneImg =
              extractPhoneImage(item.content) || "/images/showcase/astel.webp";
            const cleanDesc =
              item.short_description || stripPhoneImageLine(item.content);

            return (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#05192D]/10 bg-white shadow-[0_12px_30px_-20px_rgba(5,25,45,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0284C7]/40 hover:shadow-[0_20px_40px_-20px_rgba(5,25,45,0.24)]"
              >
                {/* Miniature Dual-Screen Preview Stage (PC + Phone) */}
                <div className="relative flex items-end justify-center gap-3 border-b border-neutral-950/8 bg-gradient-to-br from-[#F4F3EF] via-[#ECEAE4] to-[#E6E3DA] px-5 pt-6 pb-5">
                  {/* Mini PC Monitor */}
                  <div className="flex flex-col items-center w-[72%] max-w-[260px]">
                    <div className="w-full rounded-[10px] bg-gradient-to-b from-[#d8dce3] to-[#989ea9] p-[2px] shadow-lg">
                      <div className="rounded-[8px] bg-[#0a0c10] p-1.5">
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-[5px] bg-white">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={pcImg}
                            alt={`${item.title} PC görünümü`}
                            loading="lazy"
                            className="block w-full h-full object-cover object-top"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="h-3 w-7 bg-gradient-to-r from-[#8d939e] via-[#e6e8ec] to-[#8d939e]" />
                    <div className="h-1.5 w-20 rounded-full bg-[#989ea9]" />
                  </div>

                  {/* Mini Titanium Phone */}
                  <div className="w-[22%] max-w-[74px] shrink-0 rounded-[14px] bg-gradient-to-b from-[#8b909b] via-[#4b4f58] to-[#2c2f36] p-[2px] shadow-xl">
                    <div className="rounded-[12px] bg-[#060709] p-1">
                      <div className="aspect-[9/19] w-full overflow-hidden rounded-[9px] bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={phoneImg}
                          alt={`${item.title} mobil görünümü`}
                          loading="lazy"
                          className="block w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Details */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-md border border-[#05192D]/10 bg-[#F6F5F1] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#05192D]/75">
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
                      <p className="line-clamp-2 text-[13px] leading-relaxed text-neutral-600">
                        {cleanDesc}
                      </p>
                    </div>

                    {item.technologies && item.technologies.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {item.technologies.slice(0, 4).map((tech) => (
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
                      <span className="font-mono text-xs text-neutral-400">
                        /{item.slug}
                      </span>
                    )}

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
                        aria-label="Projeyi sil"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50/70 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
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
