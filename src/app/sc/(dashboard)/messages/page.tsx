"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Check,
  CheckCheck,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Tag,
  Trash2,
} from "lucide-react";
import { cn, formatDate } from "@/lib/utils/cn";
import type { ContactMessage } from "@/types/database";

type StatusFilter = "all" | "unread" | "replied";

function formatWhatsappUrl(phone: string, fullName: string, subject: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10) return null;
  let normalized = digits;
  if (normalized.startsWith("0") && normalized.length === 11) {
    normalized = `90${normalized.slice(1)}`;
  } else if (normalized.length === 10 && normalized.startsWith("5")) {
    normalized = `90${normalized}`;
  }
  const text = `Merhaba ${fullName}, STONE COUPER üzerinden "${subject}" başlıklı talebiniz için dönüş yapıyoruz.`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
}

function getTopicTone(subject: string) {
  const lower = subject.toLocaleLowerCase("tr-TR");
  if (lower.includes("soru") || lower.includes("bilgi")) {
    return {
      bar: "from-[#B48222] to-[#DEC17A]",
      badge: "border-amber-300/70 bg-amber-50 text-amber-900",
      dot: "bg-amber-500",
      kind: "Genel Bilgi",
    };
  }
  if (
    lower.includes("mobil") ||
    lower.includes("web") ||
    lower.includes("masaüstü") ||
    lower.includes("özel proje")
  ) {
    return {
      bar: "from-[#0284C7] to-[#05192D]",
      badge: "border-sky-300/70 bg-sky-50 text-[#0369A1]",
      dot: "bg-[#0284C7]",
      kind: "Özel Proje",
    };
  }
  return {
    bar: "from-[#143528] to-[#2B6E52]",
    badge: "border-emerald-300/70 bg-emerald-50 text-[#143528]",
    dot: "bg-emerald-600",
    kind: "Sektör Sistemi",
  };
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = React.useState<ContactMessage[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all");
  const [topicFilter, setTopicFilter] = React.useState<string>("all");
  const [query, setQuery] = React.useState("");

  const loadMessages = React.useCallback(async (showSpinner = false) => {
    if (showSpinner) setRefreshing(true);
    try {
      const res = await fetch("/api/admin/crud/contact_messages", {
        cache: "no-store",
      });
      const json = await res.json();
      if (res.ok) setMessages(json.data || []);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/crud/contact_messages", { cache: "no-store" })
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (active && ok) setMessages(json.data || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const toggleStatus = async (msg: ContactMessage, field: "is_read" | "is_replied") => {
    const res = await fetch("/api/admin/crud/contact_messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: msg.id, [field]: !msg[field] }),
    });
    if (res.ok) {
      toast.success("Talep durumu güncellendi.");
      await loadMessages();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu talebi silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/crud/contact_messages?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast.success("Talep silindi.");
      await loadMessages();
    }
  };

  const handleCopyPhone = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      toast.success("Telefon numarası kopyalandı.");
    } catch {
      toast.error("Kopyalanamadı.");
    }
  };

  const unreadCount = messages.filter((m) => !m.is_read).length;
  const repliedCount = messages.filter((m) => m.is_replied).length;

  // Dynamic subject/heading counts from actual incoming messages
  const topicCounts = React.useMemo(() => {
    const map = new Map<string, number>();
    for (const msg of messages) {
      const key = (msg.service_interest || "Genel Talep").trim();
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [messages]);

  const filteredMessages = React.useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return messages.filter((msg) => {
      if (statusFilter === "unread" && msg.is_read) return false;
      if (statusFilter === "replied" && !msg.is_replied) return false;
      const subject = (msg.service_interest || "Genel Talep").trim();
      if (topicFilter !== "all" && subject !== topicFilter) return false;
      if (!q) return true;
      const haystack = [
        msg.full_name,
        msg.phone,
        msg.email,
        msg.company,
        subject,
        msg.message,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("tr-TR");
      return haystack.includes(q);
    });
  }, [messages, statusFilter, topicFilter, query]);

  return (
    <div className="space-y-6">
      {/* Compact Executive Summary Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#05192D]/8 bg-white px-4 py-3.5 shadow-xs">
          <span className="text-[11px] font-semibold text-neutral-500">Toplam Talep</span>
          <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums text-[#05192D]">
            {messages.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#0284C7]/20 bg-sky-50/50 px-4 py-3.5 shadow-xs">
          <span className="text-[11px] font-semibold text-[#0369A1]">Okunmamış</span>
          <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums text-[#0284C7]">
            {unreadCount}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-600/20 bg-emerald-50/50 px-4 py-3.5 shadow-xs">
          <span className="text-[11px] font-semibold text-emerald-700">Yanıtlanan</span>
          <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums text-emerald-800">
            {repliedCount}
          </p>
        </div>
        <div className="rounded-2xl border border-[#DEC17A]/35 bg-[#FDF9EE] px-4 py-3.5 shadow-xs">
          <span className="text-[11px] font-semibold text-[#8A6218]">Farklı Başlık</span>
          <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums text-[#5C4312]">
            {topicCounts.length}
          </p>
        </div>
      </div>

      {/* Status Filter + Search + Refresh */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#05192D]/10 bg-white p-1 shadow-xs w-fit">
          {(
            [
              { id: "all" as const, label: `Tümü (${messages.length})` },
              { id: "unread" as const, label: `Okunmamış (${unreadCount})` },
              { id: "replied" as const, label: `Yanıtlanan (${repliedCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                statusFilter === tab.id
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
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="İsim, telefon, şehir veya başlık ara..."
              className="h-10 w-full rounded-xl border border-[#05192D]/12 bg-white pl-9 pr-3 text-xs text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
            />
          </div>
          <button
            type="button"
            onClick={() => void loadMessages(true)}
            title="Talepleri yenile"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#05192D]/12 bg-white text-[#05192D] hover:border-[#0284C7]/45 hover:text-[#0284C7] transition-colors cursor-pointer"
          >
            <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
          </button>
        </div>
      </div>

      {/* Dynamic Heading / Subject Filter Chips (Grouped by Exact Customer Heading!) */}
      {topicCounts.length > 0 ? (
        <div className="space-y-2">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Gelen Başlıklara Göre Filtrele
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTopicFilter("all")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                topicFilter === "all"
                  ? "border-[#05192D] bg-[#05192D] text-white"
                  : "border-[#05192D]/12 bg-white text-neutral-600 hover:border-[#0284C7]/45 hover:text-[#05192D]"
              )}
            >
              Tüm Başlıklar
            </button>
            {topicCounts.map(([topic, count]) => {
              const active = topicFilter === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setTopicFilter(active ? "all" : topic)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "border-[#143528] bg-[#143528] text-[#F7F4EC]"
                      : "border-[#05192D]/12 bg-white text-[#05192D] hover:border-[#0284C7]/45"
                  )}
                >
                  <Tag className={cn("h-3 w-3", active ? "text-[#DEC17A]" : "text-[#0284C7]")} />
                  <span>{topic}</span>
                  <span
                    className={cn(
                      "rounded-md px-1.5 py-0.5 font-mono text-[10px]",
                      active ? "bg-white/15 text-[#DEC17A]" : "bg-[#F4F3EF] text-neutral-600"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Requests List */}
      {loading ? (
        <div className="rounded-2xl border border-[#05192D]/8 bg-white py-14 text-center text-sm text-neutral-500">
          Talepler yükleniyor...
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#05192D]/15 bg-white/70 p-12 text-center space-y-2">
          <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F3EF] text-neutral-400">
            <Mail className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-[#05192D]">
            Gösterilecek talep bulunamadı
          </p>
          <p className="text-xs text-neutral-500">
            İletişim veya Proje Başlat sayfalarından müşteri hangi başlıkla yazarsa, başlığıyla birlikte anında buraya düşer.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map((msg) => {
            const subject = (msg.service_interest || "Genel Talep").trim();
            const tone = getTopicTone(subject);
            const waUrl = msg.phone
              ? formatWhatsappUrl(msg.phone, msg.full_name, subject)
              : null;

            return (
              <article
                key={msg.id}
                className={cn(
                  "relative overflow-hidden rounded-2xl border bg-white shadow-[0_12px_30px_-20px_rgba(5,25,45,0.18)] transition-all",
                  !msg.is_read ? "border-[#0284C7]/40" : "border-[#05192D]/10"
                )}
              >
                {/* Prominent Subject / Heading Top Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-950/8 bg-[#FAF9F6] px-5 py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold",
                        tone.badge
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
                      {subject}
                    </span>
                    <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-neutral-400">
                      {tone.kind}
                    </span>
                    {!msg.is_read ? (
                      <span className="rounded-full bg-[#0284C7] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                        Yeni
                      </span>
                    ) : null}
                    {msg.is_replied ? (
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700">
                        Yanıtlandı ✓
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400">
                    {formatDate(msg.created_at)}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-4">
                  {/* Sender Identity + Instant Contact Actions */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                      <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#05192D]">
                        {msg.full_name}
                      </h2>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-600">
                        {msg.company ? (
                          <span className="inline-flex items-center gap-1 font-medium text-[#05192D]/80">
                            <MapPin className="h-3.5 w-3.5 text-[#0284C7]" />
                            {msg.company}
                          </span>
                        ) : null}
                        {msg.email && msg.email !== "-" ? (
                          <span className="font-mono text-[11.5px] text-neutral-500">
                            {msg.email}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    {msg.phone ? (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <a
                          href={`tel:${msg.phone.replace(/\s+/g, "")}`}
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#05192D]/15 bg-[#05192D] px-3 font-mono text-xs font-semibold text-white hover:bg-[#0b2a4a] transition-colors"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#38BDF8]" />
                          {msg.phone}
                        </a>
                        {waUrl ? (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-emerald-600/25 bg-emerald-50 px-3 text-xs font-semibold text-emerald-800 hover:bg-emerald-600 hover:text-white transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp
                          </a>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => void handleCopyPhone(msg.phone!)}
                          title="Numarayı kopyala"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#05192D]/12 bg-white text-neutral-500 hover:text-[#05192D] cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : null}
                  </div>

                  {/* Customer Message / Structured Brief */}
                  <div className="rounded-xl border border-[#05192D]/8 bg-[#F8F7F4] p-4 text-sm leading-relaxed text-[#05192D]/90 whitespace-pre-line">
                    {msg.message}
                  </div>

                  {/* Status Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-950/6 pt-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void toggleStatus(msg, "is_read")}
                        className={cn(
                          "inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer",
                          msg.is_read
                            ? "border-[#05192D]/12 bg-white text-neutral-600 hover:text-[#05192D]"
                            : "border-[#0284C7]/30 bg-sky-50 text-[#0284C7] hover:bg-sky-100"
                        )}
                      >
                        <Check className="h-3.5 w-3.5" />
                        {msg.is_read ? "Okunmadı Yap" : "Okundu İşaretle"}
                      </button>
                      <button
                        type="button"
                        onClick={() => void toggleStatus(msg, "is_replied")}
                        className={cn(
                          "inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer",
                          msg.is_replied
                            ? "border-emerald-600/30 bg-emerald-50 text-emerald-700"
                            : "border-[#05192D]/12 bg-white text-neutral-600 hover:border-emerald-600/30 hover:text-emerald-700"
                        )}
                      >
                        <CheckCheck className="h-3.5 w-3.5" />
                        {msg.is_replied ? "Yanıtlandı ✓" : "Yanıtlandı İşaretle"}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleDelete(msg.id)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-red-200 bg-red-50/70 px-3 text-xs font-semibold text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Sil
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
