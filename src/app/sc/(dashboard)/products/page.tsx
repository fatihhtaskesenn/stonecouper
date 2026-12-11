"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Apple,
  Armchair,
  BedDouble,
  BookOpen,
  Box,
  Briefcase,
  Building2,
  CakeSlice,
  Camera,
  Car,
  Check,
  Coffee,
  Compass,
  Droplets,
  Dumbbell,
  ExternalLink,
  Flower2,
  Frame,
  Gem,
  Glasses,
  Globe,
  GraduationCap,
  Grid2x2,
  HeartHandshake,
  LayoutGrid,
  Link2,
  List,
  Loader2,
  PartyPopper,
  PawPrint,
  Pill,
  Refrigerator,
  Scale,
  Scissors,
  Search,
  Shirt,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Trash2,
  Truck,
  Utensils,
  Wrench,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { Product } from "@/types/database";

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
  avukatlar: { icon: Scale, style: "from-stone-100 to-amber-100 text-stone-800 border-stone-300/80" },
  halicilar: { icon: Grid2x2, style: "from-amber-50 to-rose-100 text-rose-800 border-rose-200/80" },
  pastaneler: { icon: CakeSlice, style: "from-rose-50 to-amber-100 text-rose-700 border-rose-200/80" },
  kuyumcular: { icon: Gem, style: "from-amber-50 to-yellow-100 text-amber-800 border-amber-300/80" },
  optikciler: { icon: Glasses, style: "from-sky-50 to-blue-100 text-blue-700 border-blue-200/80" },
  eczaneler: { icon: Pill, style: "from-emerald-50 to-teal-100 text-emerald-700 border-emerald-200/80" },
  diyetisyenler: { icon: Apple, style: "from-lime-50 to-green-100 text-green-700 border-green-200/80" },
  fizyoterapistler: { icon: Stethoscope, style: "from-teal-50 to-cyan-100 text-cyan-800 border-cyan-200/80" },
  fotografcilar: { icon: Camera, style: "from-slate-100 to-purple-100 text-slate-800 border-purple-200/80" },
  oteller: { icon: BedDouble, style: "from-indigo-50 to-sky-100 text-indigo-800 border-indigo-200/80" },
  "mimarlik-insaat": { icon: Compass, style: "from-stone-100 to-amber-100 text-stone-800 border-stone-300/80" },
  "kuru-temizleme": { icon: Shirt, style: "from-cyan-50 to-indigo-100 text-cyan-800 border-cyan-200/80" },
  "oto-yikama": { icon: Droplets, style: "from-sky-50 to-blue-100 text-sky-800 border-sky-200/80" },
  perdeciler: { icon: Frame, style: "from-amber-50 to-orange-100 text-amber-900 border-amber-200/80" },
  "surucu-kres": { icon: GraduationCap, style: "from-indigo-50 to-violet-100 text-indigo-700 border-indigo-200/80" },
  organizasyon: { icon: PartyPopper, style: "from-pink-50 to-amber-100 text-rose-700 border-pink-200/80" },
  nakliye: { icon: Truck, style: "from-slate-100 to-sky-100 text-slate-800 border-sky-200/80" },
};

type DemoFilter = "all" | "with-demo" | "without-demo";

function hasLiveDemo(item: Product): boolean {
  return Boolean(item.external_url && /^https?:\/\//i.test(item.external_url.trim()));
}

export default function AdminProductsPage() {
  const [items, setItems] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState<DemoFilter>("all");
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [demoInput, setDemoInput] = React.useState("");
  const [savingId, setSavingId] = React.useState<string | null>(null);

  const loadItems = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/crud/products", { cache: "no-store" });
      const json = await res.json();
      if (res.ok) setItems(json.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/crud/products", { cache: "no-store" })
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

  const withDemoCount = React.useMemo(
    () => items.filter(hasLiveDemo).length,
    [items]
  );
  const withoutDemoCount = items.length - withDemoCount;

  const filteredItems = React.useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    return items.filter((item) => {
      const hasDemo = hasLiveDemo(item);
      if (filter === "with-demo" && !hasDemo) return false;
      if (filter === "without-demo" && hasDemo) return false;
      if (!q) return true;
      return [item.name, item.slug, item.external_url]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("tr-TR")
        .includes(q);
    });
  }, [items, filter, searchQuery]);

  const startEditDemo = (item: Product) => {
    setEditingId(item.id);
    setDemoInput(hasLiveDemo(item) ? item.external_url || "" : "");
  };

  const saveDemoUrl = async (item: Product, nextUrl: string | null) => {
    const trimmed = (nextUrl ?? "").trim();
    if (trimmed && !/^https?:\/\//i.test(trimmed)) {
      toast.error("Demo linki https:// veya http:// ile başlamalıdır.");
      return;
    }

    setSavingId(item.id);
    try {
      const payload = {
        id: item.id,
        name: item.name,
        slug: item.slug,
        short_description: item.short_description,
        content: item.content ?? "",
        category: item.category,
        product_status: item.product_status,
        image_url: item.image_url ?? null,
        features: item.features ?? [],
        tech_stack: item.tech_stack ?? [],
        used_by: item.used_by ?? [],
        external_url: trimmed || null,
        seo_title: item.seo_title ?? null,
        seo_description: item.seo_description ?? null,
        status: item.status,
        featured: item.featured,
      };

      const res = await fetch("/api/admin/crud/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Demo linki kaydedilemedi.");
        return;
      }

      setItems((prev) =>
        prev.map((p) =>
          p.id === item.id ? { ...p, external_url: trimmed || null } : p
        )
      );
      setEditingId(null);
      setDemoInput("");
      toast.success(
        trimmed
          ? `${item.name.replace(/\s+Sistemi$/, "")} için canlı demo bağlandı.`
          : "Demo bağlantısı kaldırıldı."
      );
      await loadItems();
    } catch {
      toast.error("Bağlantı hatası oluştu.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter Pills + Search Toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#05192D]/10 bg-white p-1 shadow-xs w-fit">
          {(
            [
              { id: "all" as const, label: `Tümü (${items.length})` },
              { id: "with-demo" as const, label: `Demosu Olanlar (${withDemoCount})` },
              {
                id: "without-demo" as const,
                label: `Demosu Olmayanlar (${withoutDemoCount})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                filter === tab.id
                  ? "bg-[#05192D] text-white shadow-xs"
                  : "text-neutral-600 hover:text-[#05192D]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Meslek grubu ara..."
              className="h-10 w-full rounded-xl border border-[#05192D]/12 bg-white pl-9 pr-3 text-xs text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
            />
          </div>

          <div
            role="group"
            aria-label="Görünüm modu"
            className="inline-flex h-10 shrink-0 items-center gap-1 rounded-xl border border-[#05192D]/12 bg-white p-1 shadow-xs"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              title="Kart Görünümü"
              aria-label="Kart Görünümü"
              className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer",
                viewMode === "grid"
                  ? "bg-[#05192D] text-white shadow-xs"
                  : "text-neutral-500 hover:text-[#05192D]"
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              title="Liste Görünümü"
              aria-label="Liste Görünümü"
              className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer",
                viewMode === "list"
                  ? "bg-[#05192D] text-white shadow-xs"
                  : "text-neutral-500 hover:text-[#05192D]"
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#05192D]/8 bg-white py-14 text-center text-sm text-neutral-500">
          Sektörler yükleniyor...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#05192D]/15 bg-white/70 p-12 text-center text-sm text-neutral-500">
          Bu filtreye uygun meslek grubu bulunamadı.
        </div>
      ) : viewMode === "list" ? (
        <div className="divide-y divide-neutral-950/8 overflow-hidden rounded-2xl border border-[#05192D]/10 bg-white shadow-[0_8px_24px_-16px_rgba(5,25,45,0.14)]">
          {filteredItems.map((item) => {
            const hasDemo = hasLiveDemo(item);
            const isEditing = editingId === item.id;
            const isSaving = savingId === item.id;
            const emblem = SECTOR_EMBLEMS[item.slug] ?? {
              icon: Briefcase ?? Box,
              style: "from-slate-50 to-sky-100 text-[#05192D] border-slate-200/80",
            };
            const SectorIcon = emblem.icon;

            return (
              <div
                key={item.id}
                className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between hover:bg-[#FAF9F6]/80 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br shadow-xs ${emblem.style}`}
                  >
                    <SectorIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#05192D] truncate">
                        {item.name.replace(/\s+Sistemi$/, "")}
                      </h2>
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold",
                          hasDemo
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-neutral-200 bg-neutral-100 text-neutral-500"
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            hasDemo ? "bg-emerald-500" : "bg-neutral-400"
                          )}
                        />
                        {hasDemo ? "Demo Aktif" : "Demo Yok"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono text-neutral-400">
                      <a
                        href={`/services/${item.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[#0284C7] transition-colors"
                      >
                        /services/{item.slug}
                      </a>
                      {hasDemo && !isEditing ? (
                        <a
                          href={item.external_url!}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                        >
                          <span>{item.external_url!.replace(/^https?:\/\//, "")}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="shrink-0 sm:min-w-[240px] flex justify-end">
                  {isEditing ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        void saveDemoUrl(item, demoInput);
                      }}
                      className="flex w-full flex-wrap items-center justify-end gap-1.5"
                    >
                      <input
                        type="url"
                        autoFocus
                        value={demoInput}
                        onChange={(e) => setDemoInput(e.target.value)}
                        placeholder="https://demo-site.vercel.app/"
                        className="h-8 flex-1 min-w-[180px] rounded-lg border border-[#0284C7]/45 bg-white px-2.5 font-mono text-xs text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#05192D] px-2.5 text-xs font-semibold text-white hover:bg-[#0b2a4a] cursor-pointer"
                      >
                        {isSaving ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Check className="h-3.5 w-3.5" />
                        )}
                        Kaydet
                      </button>
                      {hasDemo ? (
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() => void saveDemoUrl(item, null)}
                          title="Kaldır"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setDemoInput("");
                        }}
                        title="İptal"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#05192D]/12 bg-white text-neutral-500 hover:text-[#05192D] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startEditDemo(item)}
                      className={cn(
                        "inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer",
                        hasDemo
                          ? "border-[#05192D]/12 bg-[#F8F7F4] text-[#05192D] hover:border-[#0284C7]/45 hover:bg-sky-50 hover:text-[#0284C7]"
                          : "border-[#0284C7]/35 bg-sky-50/80 text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
                      )}
                    >
                      <Link2 className="h-3.5 w-3.5" />
                      {hasDemo ? "Demo Linkini Değiştir" : "Demo Linki Ekle"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => {
            const hasDemo = hasLiveDemo(item);
            const isEditing = editingId === item.id;
            const isSaving = savingId === item.id;
            const emblem = SECTOR_EMBLEMS[item.slug] ?? {
              icon: Briefcase ?? Box,
              style: "from-slate-50 to-sky-100 text-[#05192D] border-slate-200/80",
            };
            const SectorIcon = emblem.icon;

            return (
              <div
                key={item.id}
                className={cn(
                  "group relative flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-[0_8px_24px_-16px_rgba(5,25,45,0.14)] transition-all duration-300",
                  hasDemo
                    ? "border-emerald-600/25 hover:border-emerald-600/45"
                    : "border-[#05192D]/10 hover:border-[#0284C7]/35"
                )}
              >
                <div className="space-y-3">
                  {/* Sector Identity (Read-only) */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_4px_10px_rgba(5,25,45,0.08)] ${emblem.style}`}
                      >
                        <SectorIcon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h2 className="font-[family-name:var(--font-display)] text-[15px] font-bold tracking-tight text-[#05192D] leading-snug">
                          {item.name.replace(/\s+Sistemi$/, "")}
                        </h2>
                        <a
                          href={`/services/${item.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-[11px] text-neutral-400 hover:text-[#0284C7] transition-colors"
                        >
                          /services/{item.slug}
                        </a>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                        hasDemo
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-neutral-200 bg-neutral-100 text-neutral-500"
                      )}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          hasDemo ? "bg-emerald-500" : "bg-neutral-400"
                        )}
                      />
                      {hasDemo ? "Demo Aktif" : "Demo Yok"}
                    </span>
                  </div>

                  {/* Current Demo URL Display */}
                  {hasDemo && !isEditing ? (
                    <a
                      href={item.external_url!}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-emerald-600/20 bg-emerald-50/50 px-3 py-2 font-mono text-[11.5px] font-medium text-emerald-800 hover:bg-emerald-50 transition-colors"
                    >
                      <span className="truncate">
                        {item.external_url!.replace(/^https?:\/\//, "")}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    </a>
                  ) : null}
                </div>

                {/* Inline Demo URL Editor OR Action Bar */}
                <div className="mt-4 border-t border-neutral-950/8 pt-3.5">
                  {isEditing ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        void saveDemoUrl(item, demoInput);
                      }}
                      className="space-y-2.5"
                    >
                      <div className="relative">
                        <Globe className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#0284C7]" />
                        <input
                          type="url"
                          autoFocus
                          value={demoInput}
                          onChange={(e) => setDemoInput(e.target.value)}
                          placeholder="https://demo-site.vercel.app/"
                          className="h-9 w-full rounded-lg border border-[#0284C7]/45 bg-white pl-8 pr-3 font-mono text-xs text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="submit"
                            disabled={isSaving}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#05192D] px-3 text-xs font-semibold text-white hover:bg-[#0b2a4a] disabled:opacity-60 transition-colors cursor-pointer"
                          >
                            {isSaving ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Check className="h-3.5 w-3.5" />
                            )}
                            Kaydet
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(null);
                              setDemoInput("");
                            }}
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#05192D]/12 bg-white px-2.5 text-xs font-medium text-neutral-600 hover:text-[#05192D] cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                            İptal
                          </button>
                        </div>

                        {hasDemo ? (
                          <button
                            type="button"
                            disabled={isSaving}
                            onClick={() => void saveDemoUrl(item, null)}
                            title="Demo linkini kaldır"
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 text-xs font-semibold text-red-600 hover:bg-red-100 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Kaldır
                          </button>
                        ) : null}
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => startEditDemo(item)}
                        className={cn(
                          "inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer",
                          hasDemo
                            ? "border-[#05192D]/12 bg-[#F8F7F4] text-[#05192D] hover:border-[#0284C7]/45 hover:bg-sky-50 hover:text-[#0284C7]"
                            : "border-[#0284C7]/35 bg-sky-50/80 text-[#0284C7] hover:bg-[#0284C7] hover:text-white"
                        )}
                      >
                        <Link2 className="h-3.5 w-3.5" />
                        {hasDemo ? "Demo Linkini Değiştir" : "Demo Linki Ekle"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
