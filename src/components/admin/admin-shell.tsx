"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Box,
  Briefcase,
  ExternalLink,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Newspaper,
  Settings,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/layout/brand-logo";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { cn } from "@/lib/utils/cn";

const ADMIN_NAV = [
  { href: "/admin", label: "Genel Bakış", icon: LayoutDashboard },
  { href: "/admin/messages", label: "Gelen Talepler", icon: Mail },
  { href: "/admin/products", label: "Ürünler", icon: Box },
  { href: "/admin/projects", label: "Projeler", icon: FolderKanban },
  { href: "/admin/services", label: "Hizmetler", icon: Briefcase },
  { href: "/admin/pages", label: "Sayfalar", icon: FileText },
  { href: "/admin/blog", label: "Blog", icon: Newspaper },
  { href: "/admin/settings", label: "Ayarlar", icon: Settings },
];

export function AdminShell({
  userEmail,
  children,
}: {
  userEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const activeNav =
    ADMIN_NAV.find((item) =>
      item.href === "/admin"
        ? pathname === "/admin"
        : pathname.startsWith(item.href)
    ) ?? ADMIN_NAV[0];

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        await supabase.auth.signOut();
      }
      toast.success("Oturum kapatıldı.");
      window.location.assign("/admin/login");
    } catch {
      toast.error("Çıkış yapılırken hata oluştu.");
    }
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-7">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2 pt-2">
          <Link href="/admin" aria-label="STONE COUPER Admin" className="block">
            <BrandLogo variant="dark-bg" size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Menüyü Kapat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <div className="space-y-1.5">
          <p className="px-3 pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">
            Yönetim
          </p>
          <nav className="space-y-1">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] transition-all duration-200",
                    active
                      ? "bg-white/[0.11] text-white font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                      : "text-white/65 hover:bg-white/[0.06] hover:text-white font-medium"
                  )}
                >
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#DEC17A]"
                    />
                  ) : null}
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0 transition-colors",
                      active
                        ? "text-[#DEC17A]"
                        : "text-white/45 group-hover:text-white/80"
                    )}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom Account & Actions */}
      <div className="space-y-2 border-t border-white/10 pt-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
              Yönetici
            </span>
          </div>
          <p className="mt-1 truncate text-xs font-semibold text-white/90">
            {userEmail}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1.5 pt-1">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 text-xs font-medium text-white/80 hover:bg-white/[0.1] hover:text-white transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#38BDF8]" />
            Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-400/20 bg-red-500/10 px-2.5 py-2 text-xs font-medium text-red-200 hover:bg-red-500/20 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Çıkış
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F6F5F1] text-[#05192D]">
      {/* Desktop Executive Sidebar */}
      <aside className="hidden lg:block w-[260px] shrink-0 bg-gradient-to-b from-[#071C31] via-[#05192D] to-[#041221] shadow-[8px_0_32px_-12px_rgba(5,25,45,0.35)]">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#05192D]/50 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-[268px] bg-gradient-to-b from-[#071C31] via-[#05192D] to-[#041221] shadow-2xl">
            {navContent}
          </aside>
        </div>
      ) : null}

      <div className="flex flex-1 flex-col min-w-0">
        {/* Clean Minimal Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#05192D]/8 bg-[#F6F5F1]/85 px-4 sm:px-6 lg:px-10 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#05192D]/12 bg-white text-[#05192D] shadow-xs cursor-pointer"
              aria-label="Menüyü Aç"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
            <div>
              <p className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold tracking-tight text-[#05192D]">
                {activeNav.label}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-50/80 px-3 py-1 text-[11px] font-semibold text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Sistem Aktif
            </span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#05192D]/12 bg-white px-3.5 text-xs font-semibold text-[#05192D] hover:border-[#0284C7]/45 hover:text-[#0284C7] transition-colors shadow-xs"
            >
              Siteyi Görüntüle
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9">
          {children}
        </main>
      </div>
    </div>
  );
}
