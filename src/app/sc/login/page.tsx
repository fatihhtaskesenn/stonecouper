"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2, Lock, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";

export default function AdminLoginPage() {
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      toast.error("Lütfen şifrenizi girin.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Giriş başarısız: Şifre hatalı.");
        return;
      }

      toast.success("Giriş başarılı. Yönlendiriliyorsunuz...");
      window.location.assign("/sc");
    } catch {
      toast.error("Bağlantı sırasında bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#04111F] px-4 py-12 text-white">
      {/* Architectural ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[460px] w-[520px] -translate-x-1/2 rounded-full bg-[#DEC17A]/[0.13] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 -left-24 h-[420px] w-[420px] rounded-full bg-[#143528]/60 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -right-24 h-[380px] w-[380px] rounded-full bg-[#0284C7]/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:26px_26px] opacity-35"
      />

      <div className="relative z-10 w-full max-w-[430px] space-y-6">
        {/* Luxury Glass Card */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#DEC17A]/22 bg-gradient-to-b from-white/[0.08] via-white/[0.045] to-white/[0.03] p-8 sm:p-9 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl">
          {/* Top champagne-gold hairline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#DEC17A] to-transparent opacity-85"
          />

          <div className="flex flex-col items-center text-center">
            <div className="-my-6">
              <BrandLogo
                variant="dark-bg"
                size="lg"
                priority
                className="[&_img]:!h-32 sm:[&_img]:!h-36"
              />
            </div>

            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#DEC17A]/25 bg-[#DEC17A]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DEC17A]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Yönetim Merkezi
            </div>

            <h1 className="mt-3.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white">
              Güvenli Giriş
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-white/55">
              Devam etmek için size tanımlanan erişim şifresini girin.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65"
              >
                <span>Erişim Şifresi</span>
                <Lock className="h-3.5 w-3.5 text-[#DEC17A]/75" />
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoFocus
                  autoComplete="current-password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 w-full rounded-xl border border-white/15 bg-[#04111F]/70 pl-4 pr-11 font-mono text-sm text-white placeholder:text-white/30 shadow-inner transition-all focus:border-[#DEC17A]/75 focus:bg-[#04111F]/90 focus:outline-none focus:ring-2 focus:ring-[#DEC17A]/25"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/45 hover:text-[#DEC17A] transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4.5 w-4.5" />
                  ) : (
                    <Eye className="h-4.5 w-4.5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group relative flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8D08F] via-[#DEC17A] to-[#C8A24E] px-5 text-sm font-bold text-[#05192D] shadow-[0_14px_32px_-10px_rgba(222,193,122,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 disabled:opacity-60 disabled:hover:translate-y-0 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Doğrulanıyor...
                </>
              ) : (
                <>
                  <span>Panele Giriş Yap</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-center border-t border-white/10 pt-5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-white/50 hover:text-[#DEC17A] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Ana Sayfaya Dön
            </Link>
          </div>
        </div>

        <p className="text-center font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/30">
          STONE COUPER · Korumalı Yönetim Alanı
        </p>
      </div>
    </div>
  );
}
