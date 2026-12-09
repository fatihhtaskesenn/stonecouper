"use client";

import * as React from "react";
import { toast } from "sonner";
import { Check, CheckCheck, Tag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils/cn";
import type { ContactMessage } from "@/types/database";

export default function AdminMessagesPage() {
  const [messages, setMessages] = React.useState<ContactMessage[]>([]);
  const [loading, setLoading] = React.useState(true);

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
      toast.success("Mesaj durumu güncellendi.");
      await loadMessages();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu mesajı silmek istediğinize emin misiniz?")) return;
    const res = await fetch(`/api/admin/crud/contact_messages?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast.success("Mesaj silindi.");
      await loadMessages();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#05192D]">İletişim Mesajları</h1>
        <p className="text-sm text-neutral-600">
          İletişim formundan gelen talepleri inceleyin ve takip edin.
        </p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-neutral-600">Yükleniyor...</div>
      ) : messages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-950/10 p-10 text-center text-sm text-neutral-600">
          Henüz iletişim mesajı bulunmuyor.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="rounded-2xl border border-neutral-950/10 bg-white p-5 space-y-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-semibold text-[#05192D]">{msg.full_name}</h2>
                    {!msg.is_read ? <Badge variant="sky">Okunmadı</Badge> : null}
                    {msg.is_replied ? <Badge variant="emerald">Yanıtlandı</Badge> : null}
                  </div>
                  <p className="text-xs text-neutral-600">
                    {[
                      msg.phone,
                      msg.email && msg.email !== "-" ? msg.email : null,
                      msg.company ? `Şehir: ${msg.company}` : null,
                    ]
                      .filter(Boolean)
                      .join(" • ")}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#0284C7]/25 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-[#05192D]">
                      <Tag className="h-3 w-3 text-[#0284C7]" />
                      {msg.service_interest}
                    </span>
                    {msg.budget ? (
                      <span className="text-xs text-neutral-500">Bütçe: {msg.budget}</span>
                    ) : null}
                  </div>
                </div>

                <span className="text-xs text-neutral-500">{formatDate(msg.created_at)}</span>
              </div>

              <p className="rounded-xl border border-neutral-950/10 bg-[#F4F3EF] p-4 text-sm text-neutral-700 whitespace-pre-line">
                {msg.message}
              </p>

              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toggleStatus(msg, "is_read")}
                >
                  <Check className="h-3.5 w-3.5" />
                  {msg.is_read ? "Okunmadı İşaretle" : "Okundu İşaretle"}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toggleStatus(msg, "is_replied")}
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  {msg.is_replied ? "Yanıtlanmadı İşaretle" : "Yanıtlandı İşaretle"}
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDelete(msg.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Sil
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
