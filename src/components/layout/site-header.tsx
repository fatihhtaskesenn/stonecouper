"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Home,
  LayoutGrid,
  Mail,
  MonitorSmartphone,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { SiteSettings } from "@/types/database";

const NAV_ITEMS = [
  { href: "/", label: "Ana Sayfa", icon: Home },
  { href: "/services", label: "Ürünler", icon: LayoutGrid },
  { href: "/products", label: "Projeler", icon: MonitorSmartphone },
  { href: "/contact", label: "İletişim", icon: Mail },
];

export function SiteHeader({ settings: _settings }: { settings: SiteSettings }) {
  void _settings;
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[#F4F3EF]/90 backdrop-blur-xl py-3 lg:py-4 border-b border-neutral-950/8"
            : "bg-transparent py-3.5 lg:py-5"
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8 relative">
          {/* Desktop Centered Editorial Nav */}
          <nav aria-label="Ana Menü" className="hidden lg:flex items-center gap-9">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1.5 text-[15px] sm:text-base tracking-[0.015em] transition-colors duration-300",
                    active
                      ? "font-medium text-[#05192D]"
                      : "font-normal text-neutral-500 hover:text-[#05192D]"
                  )}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <motion.span
                      layoutId="nav-editorial-line"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="absolute inset-x-0 bottom-0 h-[1px] bg-[#05192D]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center absolute right-4 sm:right-6 lg:right-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold tracking-[0.02em] text-[#05192D] hover:text-[#0284C7] transition-colors"
            >
              Proje Başlat
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Minimal Top Bar (no hamburger — nav lives in bottom app bar) */}
          <div className="flex w-full items-center justify-between gap-3 lg:hidden">
            <Link
              href="/"
              className="font-[family-name:var(--font-display)] text-[13px] font-bold tracking-[0.18em] text-[#05192D]"
            >
              STONE COUPER
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#05192D] hover:text-[#0284C7] transition-colors"
            >
              Proje Başlat
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Native-App Style Floating Bottom Navigation Bar (Mobile & Tablet < lg) */}
      <nav
        aria-label="Mobil Alt Menü"
        className="fixed bottom-3 inset-x-3 z-50 lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1 rounded-2xl border border-[#05192D]/12 bg-white/88 p-1.5 shadow-[0_14px_38px_-10px_rgba(5,25,45,0.24),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1 rounded-xl py-2 px-1 transition-colors",
                  active ? "text-[#05192D]" : "text-neutral-500 hover:text-[#05192D]"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="mobile-bottom-tab"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl bg-[#05192D]/[0.07]"
                  />
                ) : null}
                <Icon
                  className={cn(
                    "relative z-10 h-[18px] w-[18px] transition-colors",
                    active ? "text-[#0284C7]" : "text-current"
                  )}
                />
                <span
                  className={cn(
                    "relative z-10 text-[11px] leading-none tracking-tight",
                    active ? "font-semibold text-[#05192D]" : "font-medium"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
