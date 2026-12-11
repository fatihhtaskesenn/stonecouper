"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2, Lock } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F5F1] px-4 py-12">
      <div className="w-full max-w-md space-y-7 rounded-3xl border border-[#05192D]/10 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(5,25,45,0.16)]">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="-my-6">
            <BrandLogo
              variant="light-bg"
              size="lg"
              priority
              className="[&_img]:!h-28 sm:[&_img]:!h-32"
            />
          </div>
          <div className="space-y-1 pt-2">
            <h1 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#05192D]">
              Yönetim Paneli
            </h1>
            <p className="text-xs text-neutral-500">
              Devam etmek için yönetici şifrenizi girin.
            </p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="text-xs font-semibold text-[#05192D]"
            >
              Şifre
            </label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                autoFocus
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}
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

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Doğrulanıyor...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                Giriş Yap
              </>
            )}
          </Button>
        </form>

        <div className="text-center">
          <Link
            href="/"
            className="text-xs font-medium text-neutral-500 hover:text-[#0284C7]"
          >
            ← Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
