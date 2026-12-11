"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Building2,
  Check,
  ChevronDown,
  Copy,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Loader2,
  Lock,
  Pencil,
  Plus,
  Search,
  Shield,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn, formatDate } from "@/lib/utils/cn";

interface CredentialItem {
  id: string;
  client_name: string;
  service_name: string;
  username: string;
  password: string;
  login_url?: string | null;
  notes?: string | null;
  created_at: string;
  updated_at?: string;
}

interface PlatformPreset {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeClass: string;
  stripeClass: string;
  activeChipClass: string;
}

function GoogleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function SupabaseLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#3ECF8E"
        d="M13.35 21.39c-.64.81-1.95.36-1.97-.67l-.23-10.3h9.65c1.14 0 1.78 1.32 1.07 2.21l-8.52 8.76Z"
      />
      <path
        fill="#249361"
        d="M10.65 2.61c.64-.81 1.95-.36 1.97.67l.12 10.3H3.2c-1.14 0-1.78-1.32-1.07-2.21l8.52-8.76Z"
      />
    </svg>
  );
}

function VercelLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M12 3.5L22 20.5H2L12 3.5Z" />
    </svg>
  );
}

function GitHubLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.72 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function InstagramLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const PLATFORM_PRESETS: PlatformPreset[] = [
  {
    id: "google",
    label: "Google / Gmail",
    icon: GoogleLogo,
    badgeClass: "border-blue-200/80 bg-blue-50/70 text-[#05192D]",
    stripeClass: "bg-[#4285F4]",
    activeChipClass: "border-[#4285F4] bg-blue-50/80 text-[#05192D] ring-2 ring-[#4285F4]/20",
  },
  {
    id: "supabase",
    label: "Supabase",
    icon: SupabaseLogo,
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-900",
    stripeClass: "bg-[#3ECF8E]",
    activeChipClass: "border-[#249361] bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20",
  },
  {
    id: "admin",
    label: "Admin Paneli",
    icon: Shield,
    badgeClass: "border-amber-300 bg-amber-50 text-amber-900",
    stripeClass: "bg-amber-600",
    activeChipClass: "border-amber-600 bg-amber-50 text-amber-900 ring-2 ring-amber-500/20",
  },
  {
    id: "vercel",
    label: "Vercel",
    icon: VercelLogo,
    badgeClass: "border-slate-300 bg-slate-100 text-slate-900",
    stripeClass: "bg-slate-900",
    activeChipClass: "border-slate-900 bg-slate-100 text-slate-900 ring-2 ring-slate-800/15",
  },
  {
    id: "domain",
    label: "Domain / Alan Adı",
    icon: Globe,
    badgeClass: "border-sky-200 bg-sky-50 text-sky-800",
    stripeClass: "bg-[#0284C7]",
    activeChipClass: "border-[#0284C7] bg-sky-50 text-[#0369A1] ring-2 ring-[#0284C7]/20",
  },
  {
    id: "github",
    label: "GitHub",
    icon: GitHubLogo,
    badgeClass: "border-neutral-300 bg-neutral-100 text-neutral-900",
    stripeClass: "bg-neutral-800",
    activeChipClass: "border-neutral-800 bg-neutral-100 text-neutral-900 ring-2 ring-neutral-700/15",
  },
  {
    id: "instagram",
    label: "Instagram",
    icon: InstagramLogo,
    badgeClass: "border-pink-200 bg-pink-50 text-pink-700",
    stripeClass: "bg-pink-500",
    activeChipClass: "border-pink-500 bg-pink-50 text-pink-800 ring-2 ring-pink-500/20",
  },
];

const PRIMARY_PRESET_IDS = new Set(["google", "supabase", "admin"]);

function getPlatformStyle(service: string) {
  const lower = service.toLocaleLowerCase("tr-TR");
  const matched = PLATFORM_PRESETS.find(
    (p) =>
      p.label.toLocaleLowerCase("tr-TR") === lower ||
      lower.includes(p.id) ||
      (p.id === "google" && lower.includes("mail")) ||
      (p.id === "domain" && lower.includes("alan"))
  );
  return (
    matched ?? {
      id: "other",
      label: service,
      icon: KeyRound,
      badgeClass: "border-indigo-200 bg-indigo-50 text-indigo-800",
      stripeClass: "bg-indigo-500",
      activeChipClass: "border-indigo-500 bg-indigo-50 text-indigo-900",
    }
  );
}

interface DraftAccountRow {
  key: string;
  service_name: string;
  username: string;
  password: string;
  notes: string;
}

export default function AdminVaultPage() {
  const [items, setItems] = React.useState<CredentialItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  // Batch add OR single edit state
  const [formOpen, setFormOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [clientName, setClientName] = React.useState("");
  const [rows, setRows] = React.useState<DraftAccountRow[]>([]);
  const [showMorePlatforms, setShowMorePlatforms] = React.useState(false);
  const [customPlatform, setCustomPlatform] = React.useState("");

  const [revealedIds, setRevealedIds] = React.useState<Record<string, boolean>>({});
  const [expandedClients, setExpandedClients] = React.useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = React.useState("");
  const formRef = React.useRef<HTMLFormElement>(null);

  const loadItems = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/crud/system_credentials", {
        cache: "no-store",
      });
      const json = await res.json();
      if (res.ok) setItems(json.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/crud/system_credentials", { cache: "no-store" })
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

  const groupedClients = React.useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    const filtered = items.filter((item) => {
      if (!q) return true;
      return [
        item.client_name,
        item.service_name,
        item.username,
        item.notes,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("tr-TR")
        .includes(q);
    });

    const groups = new Map<string, CredentialItem[]>();
    for (const item of filtered) {
      const key = item.client_name.trim() || "Genel";
      const list = groups.get(key) ?? [];
      list.push(item);
      groups.set(key, list);
    }
    return Array.from(groups.entries()).sort((a, b) =>
      a[0].localeCompare(b[0], "tr-TR")
    );
  }, [items, searchQuery]);

  const toggleClientExpand = (client: string) => {
    setExpandedClients((prev) => ({ ...prev, [client]: !prev[client] }));
  };

  const openNew = (prefillClient = "") => {
    setEditingId(null);
    setClientName(prefillClient);
    // Start with Google / Gmail & Supabase ready by default for instant speed!
    setRows([
      {
        key: "google",
        service_name: "Google / Gmail",
        username: "",
        password: "",
        notes: "",
      },
      {
        key: "supabase",
        service_name: "Supabase",
        username: "",
        password: "",
        notes: "",
      },
    ]);
    setCustomPlatform("");
    setFormOpen(true);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const openEdit = (item: CredentialItem) => {
    setEditingId(item.id);
    setClientName(item.client_name);
    setRows([
      {
        key: item.id,
        service_name: item.service_name,
        username: item.username,
        password: item.password,
        notes: item.notes || "",
      },
    ]);
    setCustomPlatform("");
    setFormOpen(true);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const togglePresetPlatform = (preset: PlatformPreset) => {
    setRows((prev) => {
      const exists = prev.some((r) => r.service_name === preset.label);
      if (exists) {
        return prev.filter((r) => r.service_name !== preset.label);
      }
      const firstEmail = prev.find((r) => r.username.trim())?.username ?? "";
      return [
        ...prev,
        {
          key: `${preset.id}-${Date.now()}`,
          service_name: preset.label,
          username: firstEmail,
          password: "",
          notes: "",
        },
      ];
    });
  };

  const addCustomPlatformRow = () => {
    const label = customPlatform.trim();
    if (!label) return;
    const firstEmail = rows.find((r) => r.username.trim())?.username ?? "";
    setRows((prev) => [
      ...prev,
      {
        key: `custom-${Date.now()}`,
        service_name: label,
        username: firstEmail,
        password: "",
        notes: "",
      },
    ]);
    setCustomPlatform("");
  };

  const updateRow = (
    key: string,
    field: keyof DraftAccountRow,
    value: string
  ) => {
    setRows((prev) =>
      prev.map((r) => (r.key === key ? { ...r, [field]: value } : r))
    );
  };

  const applyFirstEmailToAll = () => {
    const email = rows.find((r) => r.username.trim())?.username.trim();
    if (!email) {
      toast.error("Önce ilk satıra bir e-posta yazın.");
      return;
    }
    setRows((prev) => prev.map((r) => ({ ...r, username: email })));
    toast.success("Aynı e-posta tüm seçili platformlara uygulandı.");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      toast.error("Lütfen müşteri / işletme adını girin.");
      return;
    }

    const filledRows = rows.filter(
      (r) => r.username.trim().length > 0 && r.password.trim().length > 0
    );
    if (filledRows.length === 0) {
      toast.error("En az bir platform için e-posta/kullanıcı adı ve şifre girin.");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const row = filledRows[0];
        const res = await fetch("/api/admin/crud/system_credentials", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editingId,
            client_name: clientName.trim(),
            service_name: row.service_name.trim() || "Diğer",
            username: row.username.trim(),
            password: row.password.trim(),
            login_url: null,
            notes: row.notes.trim() || null,
          }),
        });
        if (!res.ok) {
          toast.error("Güncelleme başarısız.");
          return;
        }
        toast.success("Şifre kaydı güncellendi.");
      } else {
        for (const row of filledRows) {
          const res = await fetch("/api/admin/crud/system_credentials", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              client_name: clientName.trim(),
              service_name: row.service_name.trim() || "Diğer",
              username: row.username.trim(),
              password: row.password.trim(),
              login_url: null,
              notes: row.notes.trim() || null,
            }),
          });
          if (!res.ok) {
            toast.error(`${row.service_name} kaydedilemedi.`);
            return;
          }
        }
        toast.success(
          `${clientName.trim()} için ${filledRows.length} hesap kasaya kaydedildi.`
        );
      }

      setFormOpen(false);
      await loadItems();
    } catch {
      toast.error("Bağlantı hatası oluştu.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu şifre kaydını silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/crud/system_credentials?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast.success("Kayıt silindi.");
      await loadItems();
    }
  };

  const copyValue = async (val: string, label: string) => {
    try {
      await navigator.clipboard.writeText(val);
      toast.success(`${label} kopyalandı.`);
    } catch {
      toast.error("Kopyalanamadı.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Müşteri, platform, mail veya not ara..."
              className="h-10 w-full rounded-xl border border-[#05192D]/12 bg-white pl-9 pr-3 text-xs text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
            />
          </div>
          <span className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#143528]/20 bg-emerald-50/70 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#143528]">
            <ShieldCheck className="h-3.5 w-3.5" />
            {groupedClients.length} İşletme · {items.length} Hesap
          </span>
        </div>

        <Button onClick={() => openNew()}>
          <Plus className="h-4 w-4" />
          Yeni Şifre Ekle
        </Button>
      </div>

      {/* Aesthetic Multi-Platform Batch Entry Form */}
      {formOpen ? (
        <form
          ref={formRef}
          onSubmit={handleSave}
          className="rounded-2xl border border-[#05192D]/12 bg-white p-5 sm:p-6 shadow-[0_20px_44px_-22px_rgba(5,25,45,0.22)] space-y-6"
        >
          <div className="flex items-center justify-between gap-3 border-b border-neutral-950/8 pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#143528] to-[#0B2018] text-[#DEC17A] shadow-sm">
                <KeyRound className="h-4.5 w-4.5" />
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#05192D]">
                  {editingId
                    ? "Hesap Kaydını Düzenle"
                    : "İşletmeye Toplu Hesap & Şifre Ekle"}
                </h2>
                <p className="text-xs text-neutral-500">
                  Müşteri adını yazıp açtığınız platform kutucuklarını işaretleyin — tüm hesapları tek seferde kaydedin.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              aria-label="Kapat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-[#05192D] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 1. Client Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#05192D]">
              1. Müşteri / İşletme Adı <span className="text-[#0284C7]">*</span>
            </label>
            <Input
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Örn: Stone Couper Yazılım Şirketi"
            />
          </div>

          {/* 2. Ready Multi-Select Platform Boxes (when adding new) */}
          {!editingId ? (
            <div className="space-y-3 rounded-xl border border-[#05192D]/8 bg-[#FAF9F6] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold text-[#05192D]">
                  2. Açılan Hesap Kutucuklarını Seçin
                </label>
                {rows.length > 1 ? (
                  <button
                    type="button"
                    onClick={applyFirstEmailToAll}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0284C7] hover:text-[#05192D] cursor-pointer"
                  >
                    <Copy className="h-3 w-3" />
                    İlk E-Postayı Tümüne Uygula
                  </button>
                ) : null}
              </div>

              {/* Primary 3 Platform Tiles (Google, Supabase, Admin) + Daha Button */}
              <div className="flex flex-wrap items-center gap-2">
                {PLATFORM_PRESETS.filter((p) => PRIMARY_PRESET_IDS.has(p.id)).map(
                  (preset) => {
                    const Icon = preset.icon;
                    const isSelected = rows.some(
                      (r) => r.service_name === preset.label
                    );
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => togglePresetPlatform(preset)}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer",
                          isSelected
                            ? preset.activeChipClass
                            : "border-[#05192D]/12 bg-white text-neutral-700 hover:border-[#0284C7]/45 hover:text-[#05192D]"
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{preset.label.split(" / ")[0]}</span>
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5 shrink-0" />
                        ) : null}
                      </button>
                    );
                  }
                )}

                <button
                  type="button"
                  onClick={() => setShowMorePlatforms((v) => !v)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer",
                    showMorePlatforms
                      ? "border-[#05192D] bg-[#05192D] text-white"
                      : "border-dashed border-[#05192D]/25 bg-white text-[#05192D] hover:border-[#0284C7] hover:text-[#0284C7]"
                  )}
                >
                  <span>Daha</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      showMorePlatforms && "rotate-180"
                    )}
                  />
                </button>
              </div>

              {/* Expanded "Daha" Tray: Other Brand Platforms + Custom Platform / Encryption Entry */}
              {showMorePlatforms ? (
                <div className="space-y-3 rounded-xl border border-[#05192D]/10 bg-white p-3.5">
                  <div className="flex flex-wrap gap-2">
                    {PLATFORM_PRESETS.filter(
                      (p) => !PRIMARY_PRESET_IDS.has(p.id)
                    ).map((preset) => {
                      const Icon = preset.icon;
                      const isSelected = rows.some(
                        (r) => r.service_name === preset.label
                      );
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => togglePresetPlatform(preset)}
                          className={cn(
                            "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer",
                            isSelected
                              ? preset.activeChipClass
                              : "border-[#05192D]/12 bg-[#FAF9F6] text-neutral-700 hover:border-[#0284C7]/45 hover:text-[#05192D]"
                          )}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          <span>{preset.label.split(" / ")[0]}</span>
                          {isSelected ? (
                            <Check className="h-3.5 w-3.5 shrink-0" />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2 border-t border-neutral-950/8 pt-3">
                    <Input
                      value={customPlatform}
                      onChange={(e) => setCustomPlatform(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addCustomPlatformRow();
                        }
                      }}
                      placeholder="Özel platform / şifreleme adı ekle (Örn: Cloudflare, iyzico, FTP, Özel PIN)..."
                      className="h-9 bg-[#FAF9F6] focus:bg-white text-xs"
                    />
                    <button
                      type="button"
                      onClick={addCustomPlatformRow}
                      className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl bg-[#05192D] px-3.5 text-xs font-semibold text-white hover:bg-[#0b2a4a] transition-colors cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Özel Ekle
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* 3. Subtle Alternating-Color Account Rows */}
          {rows.length > 0 ? (
            <div className="overflow-hidden rounded-xl border border-[#05192D]/10 divide-y divide-[#05192D]/8">
              {rows.map((row, idx) => {
                const style = getPlatformStyle(row.service_name);
                const PlatformIcon = style.icon;
                return (
                  <div
                    key={row.key}
                    className={cn(
                      "relative p-4 pl-5 space-y-3 transition-colors",
                      idx % 2 === 0 ? "bg-white" : "bg-[#F6F5F0]"
                    )}
                  >
                    {/* Platform left color accent bar */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-0 left-0 w-1",
                        style.stripeClass
                      )}
                    />

                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold",
                          style.badgeClass
                        )}
                      >
                        <PlatformIcon className="h-3.5 w-3.5" />
                        {row.service_name}
                      </span>

                      <div className="flex items-center gap-2">
                        {!editingId && rows.length > 1 ? (
                          <button
                            type="button"
                            onClick={() =>
                              setRows((prev) =>
                                prev.filter((item) => item.key !== row.key)
                              )
                            }
                            aria-label="Satırı kaldır"
                            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-neutral-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        ) : null}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <Input
                        value={row.username}
                        onChange={(e) =>
                          updateRow(row.key, "username", e.target.value)
                        }
                        placeholder="E-posta / Kullanıcı adı *"
                        className="h-9 bg-white font-mono text-xs"
                      />
                      <Input
                        value={row.password}
                        onChange={(e) =>
                          updateRow(row.key, "password", e.target.value)
                        }
                        placeholder="Şifre / Anahtar *"
                        className="h-9 bg-white font-mono text-xs"
                      />
                      <Input
                        value={row.notes}
                        onChange={(e) =>
                          updateRow(row.key, "notes", e.target.value)
                        }
                        placeholder="Not (opsiyonel)"
                        className="h-9 bg-white text-xs"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#05192D]/15 p-6 text-center text-xs text-neutral-500">
              Yukarıdan en az bir platform kutucuğu seçin.
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button type="submit" disabled={saving || rows.length === 0}>
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Lock className="h-4 w-4" />
              )}
              {editingId
                ? "Güncelle"
                : `Kasaya Kaydet (${rows.length} Platform)`}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setFormOpen(false)}
            >
              İptal
            </Button>
          </div>
        </form>
      ) : null}

      {/* Saved Client Vault Cards with Alternating Tinted Rows */}
      {loading ? (
        <div className="rounded-2xl border border-[#05192D]/8 bg-white py-14 text-center text-sm text-neutral-500">
          Kasa yükleniyor...
        </div>
      ) : groupedClients.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#05192D]/15 bg-white/70 p-12 text-center space-y-2.5">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#143528] text-[#DEC17A]">
            <KeyRound className="h-5 w-5" />
          </div>
          <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#05192D]">
            Henüz kayıtlı sistem şifresi yok
          </p>
          <p className="mx-auto max-w-md text-xs text-neutral-500 leading-relaxed">
            Müşterileriniz adına açtığınız Google, Supabase, Vercel, domain veya admin paneli şifrelerini tek seferde seçip buraya kaydedebilirsiniz.
          </p>
          <div className="pt-2">
            <Button onClick={() => openNew()}>
              <Plus className="h-4 w-4" />
              İlk Şifre Kaydını Ekle
            </Button>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#05192D]/10 bg-white divide-y divide-[#05192D]/8 shadow-[0_12px_30px_-20px_rgba(5,25,45,0.14)]">
          {groupedClients.map(([client, creds]) => {
            const isOpen =
              searchQuery.trim().length > 0 || Boolean(expandedClients[client]);
            const previewCreds = creds.slice(0, 5);
            const extraCount = creds.length - previewCreds.length;

            return (
              <section key={client} className="transition-colors">
                {/* Compact Clickable Client Row */}
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onClick={() => toggleClientExpand(client)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleClientExpand(client);
                    }
                  }}
                  className={cn(
                    "group flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 cursor-pointer select-none transition-colors",
                    isOpen
                      ? "bg-[#F8F7F3] border-b border-[#05192D]/8"
                      : "bg-white hover:bg-[#FAF9F6]"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                        isOpen
                          ? "border-[#143528] bg-[#143528] text-[#DEC17A]"
                          : "border-[#05192D]/10 bg-[#F6F5F1] text-[#05192D] group-hover:border-[#0284C7]/40 group-hover:text-[#0284C7]"
                      )}
                    >
                      <Building2 className="h-4 w-4" />
                    </span>

                    <div className="min-w-0 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <h2 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#05192D] truncate">
                        {client}
                      </h2>

                      {/* Compact platform icon preview */}
                      <div className="flex items-center gap-1">
                        {previewCreds.map((c) => {
                          const pStyle = getPlatformStyle(c.service_name);
                          const PIcon = pStyle.icon;
                          return (
                            <span
                              key={c.id}
                              title={c.service_name}
                              className={cn(
                                "inline-flex h-5.5 w-5.5 items-center justify-center rounded-md border",
                                pStyle.badgeClass
                              )}
                            >
                              <PIcon className="h-3 w-3" />
                            </span>
                          );
                        })}
                        {extraCount > 0 ? (
                          <span className="rounded-md bg-[#F4F3EF] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-neutral-600">
                            +{extraCount}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-flex rounded-md bg-[#F4F3EF] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-neutral-600">
                      {creds.length} hesap
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openNew(client);
                      }}
                      className="inline-flex h-7 items-center gap-1 rounded-lg border border-[#05192D]/12 bg-white px-2.5 text-[11px] font-semibold text-[#05192D] hover:border-[#0284C7]/45 hover:bg-sky-50 hover:text-[#0284C7] transition-colors cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                      <span className="hidden sm:inline">Ekle</span>
                    </button>
                    <span
                      className={cn(
                        "inline-flex h-7 w-7 items-center justify-center rounded-lg text-neutral-400 transition-transform",
                        isOpen && "rotate-180 text-[#05192D]"
                      )}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                {/* Expandable Credential Details */}
                {isOpen ? (
                  <div className="divide-y divide-[#05192D]/8 bg-white">
                    {creds.map((cred, idx) => {
                      const isRevealed = Boolean(revealedIds[cred.id]);
                      const style = getPlatformStyle(cred.service_name);
                      const PlatformIcon = style.icon;
                      return (
                        <div
                          key={cred.id}
                          className={cn(
                            "relative flex flex-col gap-2.5 pl-6 pr-4 sm:pr-5 py-3.5 lg:flex-row lg:items-center lg:justify-between transition-colors",
                            idx % 2 === 0
                              ? "bg-white hover:bg-sky-50/35"
                              : "bg-[#F6F5F0]/90 hover:bg-sky-50/45"
                          )}
                        >
                          {/* Subtle platform accent bar */}
                          <span
                            aria-hidden="true"
                            className={cn(
                              "absolute inset-y-0 left-0 w-1 opacity-85",
                              style.stripeClass
                            )}
                          />

                          <div className="min-w-0 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={cn(
                                  "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-0.5 text-xs font-bold",
                                  style.badgeClass
                                )}
                              >
                                <PlatformIcon className="h-3.5 w-3.5" />
                                {cred.service_name}
                              </span>
                              <span className="font-mono text-[10.5px] text-neutral-400">
                                {formatDate(cred.created_at)}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#05192D]/10 bg-white px-2.5 py-1 shadow-2xs">
                                <span className="text-[10.5px] font-semibold text-neutral-500">
                                  Hesap:
                                </span>
                                <span className="font-mono font-semibold text-[#05192D]">
                                  {cred.username}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    void copyValue(cred.username, "Hesap adı")
                                  }
                                  title="Hesabı kopyala"
                                  className="ml-0.5 text-neutral-400 hover:text-[#0284C7] cursor-pointer"
                                >
                                  <Copy className="h-3 w-3" />
                                </button>
                              </div>

                              <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#05192D]/10 bg-white px-2.5 py-1 shadow-2xs">
                                <span className="text-[10.5px] font-semibold text-neutral-500">
                                  Şifre:
                                </span>
                                <span className="font-mono font-semibold text-[#05192D]">
                                  {isRevealed ? cred.password : "••••••••••••"}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setRevealedIds((prev) => ({
                                      ...prev,
                                      [cred.id]: !prev[cred.id],
                                    }))
                                  }
                                  title={isRevealed ? "Gizle" : "Göster"}
                                  className="ml-0.5 text-neutral-400 hover:text-[#05192D] cursor-pointer"
                                >
                                  {isRevealed ? (
                                    <EyeOff className="h-3.5 w-3.5" />
                                  ) : (
                                    <Eye className="h-3.5 w-3.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    void copyValue(cred.password, "Şifre")
                                  }
                                  title="Şifreyi kopyala"
                                  className="text-neutral-400 hover:text-[#0284C7] cursor-pointer"
                                >
                                  <Copy className="h-3 w-3" />
                                </button>
                              </div>
                            </div>

                            {cred.notes ? (
                              <p className="text-xs text-neutral-500">
                                {cred.notes}
                              </p>
                            ) : null}
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => openEdit(cred)}
                              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#05192D]/12 bg-white px-3 text-xs font-semibold text-[#05192D] hover:border-[#0284C7]/40 hover:bg-sky-50 hover:text-[#0284C7] transition-colors cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                              Düzenle
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDelete(cred.id)}
                              aria-label="Kaydı sil"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50/70 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
