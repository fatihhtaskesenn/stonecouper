"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Plus,
  Power,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserCog,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn, formatDate } from "@/lib/utils/cn";

interface ManagerItem {
  id: string;
  full_name: string;
  role_note: string | null;
  is_active: boolean;
  visible_password: string | null;
  last_login_at: string | null;
  created_at: string;
}

export function ManagersStudio() {
  const [items, setItems] = React.useState<ManagerItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  const [formOpen, setFormOpen] = React.useState(false);
  const [fullName, setFullName] = React.useState("");
  const [roleNote, setRoleNote] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  const [resetId, setResetId] = React.useState<string | null>(null);
  const [resetPassword, setResetPassword] = React.useState("");
  const [revealedIds, setRevealedIds] = React.useState<Record<string, boolean>>({});

  const copyPassword = async (pwd: string) => {
    try {
      await navigator.clipboard.writeText(pwd);
      toast.success("Şifre kopyalandı.");
    } catch {
      toast.error("Kopyalanamadı.");
    }
  };

  const loadManagers = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/managers", { cache: "no-store" });
      const json = await res.json();
      if (res.ok) setItems(json.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void loadManagers();
  }, [loadManagers]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || password.trim().length < 6) {
      toast.error("Ad Soyad ve en az 6 karakterli şifre girin.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/admin/managers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName.trim(),
          role_note: roleNote.trim() || null,
          password: password.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Yönetici eklenemedi.");
        return;
      }

      toast.success(
        `${fullName.trim()} eklendi. Artık belirlediğiniz şifreyle /sc ekranından giriş yapabilir.`
      );
      setFullName("");
      setRoleNote("");
      setPassword("");
      setFormOpen(false);
      await loadManagers();
    } catch {
      toast.error("Bağlantı hatası oluştu.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (item: ManagerItem) => {
    const res = await fetch("/api/admin/managers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: item.id,
        is_active: !item.is_active,
      }),
    });
    if (res.ok) {
      toast.success(
        item.is_active
          ? `${item.full_name} pasif yapıldı — oturumu anında sonlandırıldı.`
          : `${item.full_name} tekrar aktif edildi.`
      );
      await loadManagers();
    } else {
      toast.error("Durum güncellenemedi.");
    }
  };

  const handleResetPassword = async (id: string) => {
    if (resetPassword.trim().length < 6) {
      toast.error("Yeni şifre en az 6 karakter olmalıdır.");
      return;
    }
    const res = await fetch("/api/admin/managers", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, password: resetPassword.trim() }),
    });
    const json = await res.json();
    if (!res.ok) {
      toast.error(json.error || "Şifre güncellenemedi.");
      return;
    }
    toast.success("Yönetici şifresi güncellendi.");
    setResetId(null);
    setResetPassword("");
    await loadManagers();
  };

  const handleDelete = async (item: ManagerItem) => {
    if (
      !confirm(
        `${item.full_name} yöneticisini silmek istediğinize emin misiniz? Erişimi anında iptal edilir.`
      )
    ) {
      return;
    }
    const res = await fetch(`/api/admin/managers?id=${item.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast.success("Yönetici silindi.");
      await loadManagers();
    }
  };

  return (
    <div className="space-y-6">
      {/* Owner Info Strip + Action */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#143528] to-[#0B2018] text-[#DEC17A] shadow-sm">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-[#05192D]">
              Ana Yönetici Yetkisi (Yalnızca Size Özel)
            </p>
            <p className="text-xs text-neutral-500">
              Eklediğiniz yöneticiler belirlediğiniz şifreyle /sc paneline girip yönetici ekleme dışındaki her işlemi yapabilir.
            </p>
          </div>
        </div>

        <Button onClick={() => setFormOpen((v) => !v)}>
          <Plus className="h-4 w-4" />
          Yeni Yönetici Ekle
        </Button>
      </div>

      {/* Add Manager Form */}
      {formOpen ? (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-[#05192D]/12 bg-white p-5 sm:p-6 shadow-[0_18px_40px_-22px_rgba(5,25,45,0.2)] space-y-5"
        >
          <div className="flex items-center justify-between border-b border-neutral-950/8 pb-3.5">
            <div className="flex items-center gap-2.5">
              <UserCog className="h-4.5 w-4.5 text-[#0284C7]" />
              <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#05192D]">
                Yeni Yönetici Hesabı Oluştur
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-[#05192D] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#05192D]">
                Ad Soyad <span className="text-[#0284C7]">*</span>
              </label>
              <Input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Örn: Ahmet Yılmaz"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#05192D]">
                Giriş Şifresi <span className="text-[#0284C7]">*</span>
              </label>
              <div className="relative">
                <Input
                  required
                  minLength={6}
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="En az 6 karakter"
                  className="pr-10 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#05192D] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#05192D]">
                Görev / Not (Opsiyonel)
              </label>
              <Input
                value={roleNote}
                onChange={(e) => setRoleNote(e.target.value)}
                placeholder="Örn: Satış & Müşteri Takibi"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <Button type="submit" disabled={saving}>
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Check className="h-4 w-4" />
              )}
              Yöneticiyi Kaydet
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

      {/* Managers List */}
      {loading ? (
        <div className="rounded-2xl border border-[#05192D]/8 bg-white py-12 text-center text-sm text-neutral-500">
          Yöneticiler yükleniyor...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#05192D]/15 bg-white/70 p-10 text-center space-y-2">
          <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#05192D] text-[#DEC17A]">
            <UserCheck className="h-5 w-5" />
          </div>
          <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#05192D]">
            Henüz eklenmiş başka yönetici yok
          </p>
          <p className="mx-auto max-w-md text-xs text-neutral-500">
            Ekip arkadaşlarınız için şifre oluşturduğunuzda doğrudan /sc giriş ekranından kendi şifreleriyle paneli kullanabilirler.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#05192D]/10 bg-white divide-y divide-[#05192D]/8 shadow-[0_12px_30px_-20px_rgba(5,25,45,0.14)]">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between hover:bg-[#FAF9F6] transition-colors"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[#05192D]">
                    {item.full_name}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold",
                      item.is_active
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-neutral-100 text-neutral-500 border border-neutral-200"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        item.is_active ? "bg-emerald-500" : "bg-neutral-400"
                      )}
                    />
                    {item.is_active ? "Aktif" : "Pasif"}
                  </span>
                  {item.role_note ? (
                    <span className="rounded-md bg-[#F4F3EF] px-2 py-0.5 text-[11px] font-medium text-neutral-600">
                      {item.role_note}
                    </span>
                  ) : null}
                </div>
                <p className="font-mono text-[11px] text-neutral-400">
                  Eklendi: {formatDate(item.created_at)}
                  {item.last_login_at
                    ? ` · Son giriş: ${formatDate(item.last_login_at)}`
                    : " · Henüz giriş yapmadı"}
                </p>

                {/* Owner-only viewable manager password */}
                <div className="pt-1">
                  {item.visible_password ? (
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#05192D]/10 bg-[#FAF9F6] px-2.5 py-1 text-xs">
                      <span className="text-[10.5px] font-semibold text-neutral-500">
                        Şifre:
                      </span>
                      <span className="font-mono font-semibold text-[#05192D]">
                        {revealedIds[item.id]
                          ? item.visible_password
                          : "••••••••"}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedIds((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id],
                          }))
                        }
                        title={revealedIds[item.id] ? "Gizle" : "Göster"}
                        className="ml-0.5 text-neutral-400 hover:text-[#05192D] cursor-pointer"
                      >
                        {revealedIds[item.id] ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => void copyPassword(item.visible_password!)}
                        title="Şifreyi kopyala"
                        className="text-neutral-400 hover:text-[#0284C7] cursor-pointer"
                      >
                        <Copy className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-[11px] text-neutral-400">
                      Şifreyi görmek için bir kez &ldquo;Şifre Değiştir&rdquo; ile yeniden kaydedin.
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {resetId === item.id ? (
                  <div className="flex items-center gap-1.5">
                    <Input
                      type="text"
                      value={resetPassword}
                      onChange={(e) => setResetPassword(e.target.value)}
                      placeholder="Yeni şifre (min 6)"
                      className="h-8 w-40 font-mono text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => void handleResetPassword(item.id)}
                      className="inline-flex h-8 items-center rounded-lg bg-[#05192D] px-2.5 text-xs font-semibold text-white hover:bg-[#0b2a4a] cursor-pointer"
                    >
                      Kaydet
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setResetId(null);
                        setResetPassword("");
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:bg-neutral-100 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setResetId(item.id);
                      setResetPassword("");
                    }}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#05192D]/12 bg-white px-2.5 text-xs font-semibold text-[#05192D] hover:border-[#0284C7]/45 hover:text-[#0284C7] cursor-pointer"
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    Şifre Değiştir
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => void handleToggleActive(item)}
                  className={cn(
                    "inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-semibold transition-colors cursor-pointer",
                    item.is_active
                      ? "border-amber-200 bg-amber-50/70 text-amber-800 hover:bg-amber-100"
                      : "border-emerald-200 bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100"
                  )}
                >
                  <Power className="h-3.5 w-3.5" />
                  {item.is_active ? "Durdur" : "Aktif Et"}
                </button>

                <button
                  type="button"
                  onClick={() => void handleDelete(item)}
                  aria-label="Yöneticiyi sil"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50/70 text-red-600 hover:bg-red-100 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
