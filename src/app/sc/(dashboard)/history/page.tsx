"use client";

import * as React from "react";
import {
  Box,
  Clock,
  FolderKanban,
  History,
  KeyRound,
  LogIn,
  Mail,
  RefreshCw,
  Search,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

type ActionType = "demo" | "project" | "vault" | "message" | "login";

interface ActivityItem {
  id: string;
  actor_name: string;
  actor_role: "owner" | "manager";
  action_type: ActionType;
  summary: string;
  target_label: string | null;
  created_at: string;
}

const TYPE_META: Record<
  ActionType,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badgeClass: string;
    stripeClass: string;
  }
> = {
  demo: {
    label: "Demo",
    icon: Box,
    badgeClass: "border-sky-200 bg-sky-50 text-[#0369A1]",
    stripeClass: "bg-[#0284C7]",
  },
  project: {
    label: "Proje",
    icon: FolderKanban,
    badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
    stripeClass: "bg-amber-500",
  },
  vault: {
    label: "Şifre Kasası",
    icon: KeyRound,
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
    stripeClass: "bg-[#143528]",
  },
  message: {
    label: "Talep",
    icon: Mail,
    badgeClass: "border-indigo-200 bg-indigo-50 text-indigo-800",
    stripeClass: "bg-indigo-500",
  },
  login: {
    label: "Giriş",
    icon: LogIn,
    badgeClass: "border-slate-200 bg-slate-100 text-slate-700",
    stripeClass: "bg-slate-400",
  },
};

const ACTOR_PALETTE = [
  { pill: "bg-[#0284C7] text-white shadow-xs", icon: "text-white/90" },
  { pill: "bg-[#059669] text-white shadow-xs", icon: "text-white/90" },
  { pill: "bg-[#7C3AED] text-white shadow-xs", icon: "text-white/90" },
  { pill: "bg-[#EA580C] text-white shadow-xs", icon: "text-white/90" },
  { pill: "bg-[#E11D48] text-white shadow-xs", icon: "text-white/90" },
  { pill: "bg-[#0D9488] text-white shadow-xs", icon: "text-white/90" },
  { pill: "bg-[#4F46E5] text-white shadow-xs", icon: "text-white/90" },
  { pill: "bg-[#C026D3] text-white shadow-xs", icon: "text-white/90" },
];

function formatDateTime(iso: string) {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function AdminHistoryPage() {
  const [items, setItems] = React.useState<ActivityItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const [typeFilter, setTypeFilter] = React.useState<"all" | ActionType>("all");
  const [actorFilter, setActorFilter] = React.useState<string>("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  const loadLogs = React.useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/activity", { cache: "no-store" });
      const json = await res.json();
      if (res.ok) setItems(json.data || []);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/activity", { cache: "no-store" })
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

  const actors = React.useMemo(() => {
    const set = new Set<string>();
    for (const item of items) {
      if (item.actor_name) set.add(item.actor_name);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "tr-TR"));
  }, [items]);

  const actorColorMap = React.useMemo(() => {
    const map = new Map<string, (typeof ACTOR_PALETTE)[number]>();
    actors.forEach((name, index) => {
      map.set(name, ACTOR_PALETTE[index % ACTOR_PALETTE.length]);
    });
    return map;
  }, [actors]);

  const filtered = React.useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    return items.filter((item) => {
      if (typeFilter !== "all" && item.action_type !== typeFilter) return false;
      if (actorFilter !== "all" && item.actor_name !== actorFilter) return false;
      if (!q) return true;
      return [item.actor_name, item.summary, item.target_label]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("tr-TR")
        .includes(q);
    });
  }, [items, typeFilter, actorFilter, searchQuery]);

  return (
    <div className="space-y-5">
      {/* Top Search & Refresh Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Kişi, işlem veya kayıt ara..."
              className="h-10 w-full rounded-xl border border-[#05192D]/12 bg-white pl-9 pr-3 text-xs text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
            />
          </div>

          {actors.length > 1 ? (
            <select
              value={actorFilter}
              onChange={(e) => setActorFilter(e.target.value)}
              className="h-10 rounded-xl border border-[#05192D]/12 bg-white px-3 text-xs font-semibold text-[#05192D] focus:border-[#0284C7] focus:outline-none"
            >
              <option value="all">Tüm Kişiler</option>
              {actors.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#05192D]/10 bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#05192D]">
            <History className="h-3.5 w-3.5 text-[#0284C7]" />
            {filtered.length} Kayıt
          </span>
          <button
            type="button"
            onClick={() => void loadLogs()}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#05192D]/12 bg-white px-3 text-xs font-semibold text-[#05192D] hover:border-[#0284C7]/45 hover:text-[#0284C7] transition-colors cursor-pointer"
          >
            <RefreshCw
              className={cn("h-3.5 w-3.5", refreshing && "animate-spin")}
            />
            Yenile
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setTypeFilter("all")}
          className={cn(
            "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
            typeFilter === "all"
              ? "border-[#05192D] bg-[#05192D] text-white"
              : "border-[#05192D]/12 bg-white text-neutral-600 hover:text-[#05192D]"
          )}
        >
          Tümü
        </button>
        {(Object.keys(TYPE_META) as ActionType[]).map((key) => {
          const meta = TYPE_META[key];
          const Icon = meta.icon;
          const active = typeFilter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setTypeFilter(active ? "all" : key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                active
                  ? "border-[#143528] bg-[#143528] text-[#F7F4EC]"
                  : "border-[#05192D]/12 bg-white text-neutral-700 hover:border-[#0284C7]/45"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {meta.label}
            </button>
          );
        })}
      </div>

      {/* Activity Feed */}
      {loading ? (
        <div className="rounded-2xl border border-[#05192D]/8 bg-white py-14 text-center text-sm text-neutral-500">
          İşlem geçmişi yükleniyor...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#05192D]/15 bg-white/70 p-12 text-center space-y-2">
          <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#05192D] text-[#DEC17A]">
            <History className="h-5 w-5" />
          </div>
          <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#05192D]">
            Henüz işlem kaydı bulunmuyor
          </p>
          <p className="mx-auto max-w-md text-xs text-neutral-500">
            Yöneticiler panele giriş yaptığında, demo eklediğinde, proje yayınladığında veya şifre kaydettiğinde her hareket otomatik olarak buraya düşer.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#05192D]/10 bg-white divide-y divide-[#05192D]/8 shadow-[0_12px_30px_-20px_rgba(5,25,45,0.14)]">
          {filtered.map((item, idx) => {
            const meta = TYPE_META[item.action_type] ?? TYPE_META.login;
            const Icon = meta.icon;
            const actorStyle =
              actorColorMap.get(item.actor_name) ?? ACTOR_PALETTE[0];
            return (
              <div
                key={item.id}
                className={cn(
                  "relative flex flex-col gap-2 pl-5 pr-4 sm:pr-5 py-3.5 sm:flex-row sm:items-center sm:justify-between transition-colors",
                  idx % 2 === 0 ? "bg-white" : "bg-[#FAF9F6]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-0 left-0 w-1 opacity-85",
                    meta.stripeClass
                  )}
                />

                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Distinct color per manager so the list is scannable at a glance */}
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-bold",
                        actorStyle.pill
                      )}
                    >
                      <User className={cn("h-3 w-3", actorStyle.icon)} />
                      {item.actor_name}
                    </span>

                    {/* Category Tag */}
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-semibold",
                        meta.badgeClass
                      )}
                    >
                      <Icon className="h-3 w-3" />
                      {meta.label}
                    </span>

                    {item.target_label ? (
                      <span className="truncate text-xs font-bold text-[#05192D]">
                        {item.target_label}
                      </span>
                    ) : null}
                  </div>

                  <p className="text-xs text-neutral-600">{item.summary}</p>
                </div>

                <div className="inline-flex items-center gap-1.5 shrink-0 font-mono text-[11px] text-neutral-400">
                  <Clock className="h-3 w-3" />
                  {formatDateTime(item.created_at)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
