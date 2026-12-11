"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Box,
  ExternalLink,
  FolderKanban,
  History,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Mail,
  Moon,
  Sun,
  User,
  UserCog,
} from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/layout/brand-logo";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { cn } from "@/lib/utils/cn";

const BASE_ADMIN_NAV = [
  { href: "/sc", label: "Genel Bakış", mobileLabel: "Özet", icon: LayoutDashboard },
  { href: "/sc/messages", label: "Gelen Talepler", mobileLabel: "Talepler", icon: Mail },
  { href: "/sc/products", label: "Ürünler", mobileLabel: "Ürünler", icon: Box },
  { href: "/sc/projects", label: "Projeler", mobileLabel: "Projeler", icon: FolderKanban },
  { href: "/sc/vault", label: "Sistem Şifreleri", mobileLabel: "Şifreler", icon: KeyRound },
  { href: "/sc/history", label: "Geçmiş", mobileLabel: "Geçmiş", icon: History },
];

const OWNER_ONLY_NAV = {
  href: "/sc/admins",
  label: "Yöneticiler",
  mobileLabel: "Yönetici",
  icon: UserCog,
};

const THEME_STORAGE_KEY = "sc_admin_theme";
const THEME_EVENT = "sc-admin-theme-change";

function subscribeAdminTheme(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getAdminThemeSnapshot(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
    ? "dark"
    : "light";
}

function getAdminThemeServerSnapshot(): "light" | "dark" {
  return "light";
}

export function AdminShell({
  actorName = "Fatih",
  isOwner = false,
  children,
}: {
  userEmail?: string;
  actorName?: string;
  isOwner?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const theme = React.useSyncExternalStore(
    subscribeAdminTheme,
    getAdminThemeSnapshot,
    getAdminThemeServerSnapshot
  );
  const darkMode = theme === "dark";

  const toggleDarkMode = () => {
    const next = darkMode ? "light" : "dark";
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };
  const navItems = React.useMemo(
    () => (isOwner ? [...BASE_ADMIN_NAV, OWNER_ONLY_NAV] : BASE_ADMIN_NAV),
    [isOwner]
  );

  const activeNav =
    navItems.find((item) =>
      item.href === "/sc"
        ? pathname === "/sc"
        : pathname.startsWith(item.href)
    ) ?? navItems[0];

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        await supabase.auth.signOut();
      }
      toast.success("Oturum kapatıldı.");
      window.location.assign("/sc/login");
    } catch {
      toast.error("Çıkış yapılırken hata oluştu.");
    }
  };

  const navContent = (
    <div className="relative flex h-full flex-col justify-between overflow-hidden px-4 py-5">
      {/* Subtle luxury top radial ambient sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#DEC17A]/[0.08] blur-3xl"
      />

      <div className="relative space-y-6">
        {/* Prominent Brand Header */}
        <div className="relative flex items-center justify-center px-1 pb-3">
          <Link
            href="/sc"
            aria-label="STONE COUPER Admin"
            className="block -my-4 transition-transform duration-200 hover:scale-[1.02]"
          >
            <BrandLogo
              variant="dark-bg"
              size="lg"
              priority
              className="[&_img]:!h-28 sm:[&_img]:!h-32 [&_img]:max-w-[232px]"
            />
          </Link>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 bottom-0 h-px bg-gradient-to-r from-transparent via-[#DEC17A]/30 to-transparent"
          />
        </div>

        {/* Navigation */}
        <div className="space-y-2">
          <p className="px-3 pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#DEC17A]/55">
            Yönetim
          </p>
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/sc"
                  ? pathname === "/sc"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-xl px-2.5 py-2 text-[13.5px] transition-all duration-200",
                    active
                      ? "border border-[#DEC17A]/25 bg-gradient-to-r from-[#DEC17A]/[0.16] via-[#DEC17A]/[0.07] to-transparent text-white font-semibold shadow-[0_8px_24px_-12px_rgba(0,0,0,0.55)]"
                      : "border border-transparent text-white/65 hover:border-white/[0.07] hover:bg-white/[0.045] hover:text-white font-medium"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200",
                      active
                        ? "bg-gradient-to-br from-[#E7CE8E] to-[#C8A456] text-[#05192D] shadow-[0_4px_14px_-2px_rgba(222,193,122,0.45)]"
                        : "bg-white/[0.05] text-white/55 group-hover:bg-white/[0.1] group-hover:text-white"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="flex-1 truncate tracking-tight">
                    {item.label}
                  </span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#DEC17A] shadow-[0_0_8px_rgba(222,193,122,0.9)]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Active User Strip + Clean Bottom Actions (No Email) */}
      <div className="relative space-y-3 pt-4">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
        <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2.5">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/15 text-xs font-bold text-[#38BDF8]">
            <User className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-white leading-tight">
              {actorName}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[10px] font-medium text-white/50">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Aktif Yönetici
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/"
            target="_blank"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 text-xs font-semibold text-white/80 hover:border-white/20 hover:bg-white/[0.1] hover:text-white transition-all"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#38BDF8]" />
            Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-red-400/20 bg-red-500/10 px-3 text-xs font-semibold text-red-200 hover:border-red-400/35 hover:bg-red-500/20 hover:text-white transition-all cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Çıkış
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      data-admin-theme={theme}
      className="admin-root flex min-h-screen bg-[#F6F5F1] text-[#05192D] transition-colors duration-200"
    >
      {/* Desktop Executive Sidebar */}
      <aside className="hidden lg:block w-[272px] shrink-0 border-r border-[#DEC17A]/12 bg-gradient-to-b from-[#081F36] via-[#05192D] to-[#03101E] shadow-[10px_0_36px_-14px_rgba(5,25,45,0.42)]">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      <div className="flex flex-1 flex-col min-w-0">
        {/* Clean Minimal Top Bar */}
        <header className="admin-topbar sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#05192D]/8 bg-[#F6F5F1]/85 px-4 sm:px-6 lg:px-10 backdrop-blur-xl transition-colors duration-200">
          <div className="flex items-center gap-3">
            <Link
              href="/sc"
              aria-label="STONE COUPER"
              className="lg:hidden shrink-0"
            >
              <BrandLogo
                variant={darkMode ? "dark-bg" : "light-bg"}
                size="sm"
                priority
              />
            </Link>
            <span
              aria-hidden="true"
              className="lg:hidden h-4 w-px bg-[#05192D]/15"
            />
            <p className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold tracking-tight text-[#05192D]">
              {activeNav.label}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Eye-Friendly Dark Mode Toggle (Admin Panel Only) */}
            <button
              type="button"
              onClick={toggleDarkMode}
              title={darkMode ? "Açık Moda Geç" : "Koyu Moda Geç"}
              aria-label={darkMode ? "Açık Moda Geç" : "Koyu Moda Geç"}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-[10px] border transition-colors shadow-xs cursor-pointer",
                darkMode
                  ? "border-[#DEC17A]/30 bg-[#152130] text-[#DEC17A] hover:bg-[#1C2B3E]"
                  : "border-[#05192D]/12 bg-white text-[#05192D] hover:border-[#0284C7]/45 hover:text-[#0284C7]"
              )}
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* Active Logged-In Admin Name Badge (uniform style) */}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#05192D]/15 bg-[#05192D] px-3 py-1 text-[11.5px] font-bold text-white shadow-2xs">
              <User className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span className="max-w-[120px] sm:max-w-[180px] truncate">
                {actorName}
              </span>
            </span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#05192D]/12 bg-white px-3 sm:px-3.5 text-xs font-semibold text-[#05192D] hover:border-[#0284C7]/45 hover:text-[#0284C7] transition-colors shadow-xs"
            >
              <span className="hidden sm:inline">Siteyi Görüntüle</span>
              <span className="sm:hidden">Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Çıkış Yap"
              title="Çıkış Yap"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-red-200 bg-red-50/80 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 mx-auto w-full max-w-6xl px-4 pt-6 pb-24 sm:px-6 sm:pt-8 lg:px-10 lg:py-9">
          {children}
        </main>
      </div>

      {/* Mobile App-Style Bottom Navigation Bar */}
      <nav
        aria-label="Yönetim Menüsü"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#DEC17A]/18 bg-[#05192D]/95 backdrop-blur-md shadow-[0_-10px_30px_-10px_rgba(5,25,45,0.45)] pb-[env(safe-area-inset-bottom)]"
      >
        <div
          className={cn(
            "mx-auto grid max-w-lg px-1 py-1.5",
            navItems.length === 7 ? "grid-cols-7" : "grid-cols-6"
          )}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/sc"
                ? pathname === "/sc"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-all",
                  active ? "text-[#DEC17A]" : "text-white/55 hover:text-white/85"
                )}
              >
                <span
                  className={cn(
                    "inline-flex h-8 w-8 items-center justify-center rounded-xl transition-all",
                    active
                      ? "bg-gradient-to-br from-[#E7CE8E] to-[#C8A456] text-[#05192D] shadow-[0_4px_14px_-2px_rgba(222,193,122,0.5)]"
                      : "bg-transparent"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span
                  className={cn(
                    "text-[10px] leading-none tracking-tight",
                    active ? "font-bold text-white" : "font-medium"
                  )}
                >
                  {item.mobileLabel}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
