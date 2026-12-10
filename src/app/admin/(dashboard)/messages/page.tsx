"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Check,
  CheckCheck,
  MapPin,
  Phone,
  Search,
  Tag,
  Trash2,
} from "lucide-react";
import { cn, formatDate } from "@/lib/utils/cn";
import type { ContactMessage } from "@/types/database";

type FilterMode = "all" | "unread" | "replied";

export default function AdminMessagesPage() {
  const [messages, setMessages] = React.useState<ContactMessage[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState<FilterMode>("all");
  const [query, setQuery] = React.useState("");

  const loadMessages = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/crud/contact_messages");
      const json = await res.json();
      if (res.ok) setMessages(json.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    fetch("/api/admin/crud/contact_messages")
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
      toast.success("Durum güncellendi.");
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

  const unreadCount = messages.filter((m) => !m.is_read).length;
  const repliedCount = messages.filter((m) => m.is_replied).length;

  const filteredMessages = React.useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return messages.filter((msg) => {
      if (filter === "unread" && msg.is_read) return false;
      if (filter === "replied" && !msg.is_replied) return false;
      if (!q) return true;
      const haystack = [
        msg.full_name,
        msg.phone,
        msg.company,
        msg.service_interest,
        msg.message,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("tr-TR");
      return haystack.includes(q);
    });
  }, [messages, filter, query]);

  return (
    <div className="space-y-6">
      {/* Clean Filter & Search Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex items-center gap-1 rounded-xl border border-[#05192D]/10 bg-white p-1 shadow-xs w-fit">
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

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="İsim, telefon veya sektör ara..."
            className="h-10 w-full rounded-xl border border-[#05192D]/12 bg-white pl-9 pr-3 text-xs text-[#05192D] placeholder:text-neutral-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
          />
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#05192D]/8 bg-white py-14 text-center text-sm text-neutral-500">
          Talepler yükleniyor...
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#05192D]/15 bg-white/70 p-12 text-center space-y-1.5">
          <p className="text-sm font-semibold text-[#05192D]">
            Gösterilecek talep bulunamadı
          </p>
          <p className="text-xs text-neutral-500">
            İletişim veya Proje Başlat sayfalarından gelen başvurular burada listelenir.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "relative overflow-hidden rounded-2xl border bg-white p-5 sm:p-6 shadow-[0_10px_28px_-18px_rgba(5,25,45,0.15)] transition-all",
                !msg.is_read
                  ? "border-[#0284C7]/35"
                  : "border-[#05192D]/10"
              )}
            >
              {!msg.is_read ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#0284C7] to-[#143528]"
                />
              ) : null}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#05192D]">
                      {msg.full_name}
                    </h2>
                    {!msg.is_read ? (
                      <span className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                        Yeni
                      </span>
                    ) : null}
                    {msg.is_replied ? (
                      <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        Yanıtlandı
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-neutral-600">
                    {msg.phone ? (
                      <a
                        href={`tel:${msg.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-600/20 bg-emerald-50/70 px-2.5 py-1 font-mono font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                      >
                        <Phone className="h-3 w-3" />
                        {msg.phone}
                      </a>
                    ) : null}
                    {msg.company ? (
                      <span className="inline-flex items-center gap-1 text-neutral-600">
                        <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                        {msg.company}
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#0284C7]/20 bg-sky-50/80 px-2.5 py-1 font-semibold text-[#05192D]">
                      <Tag className="h-3 w-3 text-[#0284C7]" />
                      {msg.service_interest}
                    </span>
                  </div>
                </div>

                <span className="font-mono text-[11px] text-neutral-400 shrink-0">
                  {formatDate(msg.created_at)}
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-[#05192D]/8 bg-[#F8F7F4] p-4 text-sm leading-relaxed text-[#05192D]/90 whitespace-pre-line">
                {msg.message}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-950/6 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleStatus(msg, "is_read")}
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
                    onClick={() => toggleStatus(msg, "is_replied")}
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
                  onClick={() => handleDelete(msg.id)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-red-200 bg-red-50/70 px-3 text-xs font-semibold text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
