"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Lock } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const configured = isSupabaseConfigured();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) {
      toast.error("Supabase ortam değişkenleri (.env.local) henüz yapılandırılmamış.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        toast.error("Giriş başarısız: E-posta veya şifre hatalı.");
        return;
      }

      toast.success("Giriş başarılı. Yönlendiriliyorsunuz...");
      router.push("/admin");
      router.refresh();
    } catch {
      toast.error("Bağlantı sırasında bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F3EF] bg-tech-grid px-4 py-12">
      <div className="w-full max-w-md space-y-8 rounded-3xl border border-neutral-950/10 bg-white p-8 shadow-[0_20px_50px_rgba(5,25,45,0.08)]">
        <div className="flex flex-col items-center text-center space-y-4">
          <BrandLogo variant="light-bg" size="lg" priority />
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-[#05192D]">Yönetim Paneli Girişi</h1>
            <p className="text-xs text-neutral-500">
              Yetkili yönetici hesabınızla oturum açın.
            </p>
          </div>
        </div>

        {!configured ? (
          <div className="rounded-xl border border-amber-500/30 bg-amber-50 p-4 text-xs leading-relaxed text-amber-800">
            Supabase bağlantısı yapılandırılmamış. Giriş yapabilmek için{" "}
            <code className="font-mono font-semibold">.env.local</code> dosyasını oluşturup{" "}
            <code className="font-mono font-semibold">README.md</code> adımlarını takip edin.
          </div>
        ) : null}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-semibold text-[#05192D]">
              E-posta
            </label>
            <Input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@stonecouper.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-xs font-semibold text-[#05192D]">
              Şifre
            </label>
            <Input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={loading || !configured}>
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
          <Link href="/" className="text-xs font-medium text-neutral-500 hover:text-[#0284C7]">
            ← Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
