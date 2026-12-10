"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const STORAGE_KEY = "sc_cookie_consent_v1";
const OPEN_SETTINGS_EVENT = "sc:open-cookie-settings";

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

function readStoredConsent(): CookiePreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.analytics === "boolean" && typeof parsed.marketing === "boolean") {
      return {
        necessary: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function saveConsent(prefs: { analytics: boolean; marketing: boolean }): CookiePreferences {
  const payload: CookiePreferences = {
    necessary: true,
    analytics: prefs.analytics,
    marketing: prefs.marketing,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / private mode errors
  }
  return payload;
}

const emptySubscribe = () => () => {};

export function openCookieSettings() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
  }
}

export function CookieConsent() {
  const shouldReduceMotion = useReducedMotion();
  const isClient = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [saved, setSaved] = React.useState<CookiePreferences | null>(() =>
    readStoredConsent()
  );
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const [analytics, setAnalytics] = React.useState<boolean>(
    () => readStoredConsent()?.analytics ?? false
  );
  const [marketing, setMarketing] = React.useState<boolean>(
    () => readStoredConsent()?.marketing ?? false
  );

  React.useEffect(() => {
    const onOpen = () => {
      const current = readStoredConsent();
      if (current) {
        setAnalytics(current.analytics);
        setMarketing(current.marketing);
      }
      setSettingsOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen);
  }, []);

  if (!isClient) return null;

  const showBanner = saved === null && !settingsOpen;

  const handleAcceptAll = () => {
    const next = saveConsent({ analytics: true, marketing: true });
    setAnalytics(true);
    setMarketing(true);
    setSaved(next);
    setSettingsOpen(false);
  };

  const handleOnlyNecessary = () => {
    const next = saveConsent({ analytics: false, marketing: false });
    setAnalytics(false);
    setMarketing(false);
    setSaved(next);
    setSettingsOpen(false);
  };

  const handleSaveCustom = () => {
    const next = saveConsent({ analytics, marketing });
    setSaved(next);
    setSettingsOpen(false);
  };

  return (
    <>
      {/* Bottom Floating KVKK Cookie Banner */}
      <AnimatePresence>
        {showBanner ? (
          <motion.aside
            role="region"
            aria-label="Çerez Tercihleri Bildirimi"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[82px] inset-x-3 z-[80] mx-auto max-w-4xl lg:bottom-5 lg:inset-x-6"
          >
            <div className="rounded-2xl border border-[#05192D]/15 bg-white/95 p-4 sm:p-5 shadow-[0_20px_50px_-16px_rgba(5,25,45,0.28)] backdrop-blur-xl">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#05192D]/10 bg-[#F4F3EF] text-[#05192D]">
                    <Cookie className="h-4 w-4 text-[#0284C7]" />
                  </span>
                  <div className="space-y-1 text-xs sm:text-[13px] leading-relaxed text-neutral-600">
                    <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[#05192D]">
                      Çerez ve Gizlilik Tercihleriniz
                    </p>
                    <p>
                      6698 sayılı KVKK kapsamında sitenin güvenli çalışması için zorunlu çerezler kullanıyoruz. Analitik ve pazarlama çerezleri yalnızca açık rızanızla etkinleştirilir. Detaylar için{" "}
                      <Link
                        href="/cerez-politikasi"
                        className="font-semibold text-[#0284C7] underline underline-offset-2 hover:text-[#05192D]"
                      >
                        Çerez Politikası
                      </Link>{" "}
                      ve{" "}
                      <Link
                        href="/kvkk"
                        className="font-semibold text-[#0284C7] underline underline-offset-2 hover:text-[#05192D]"
                      >
                        KVKK Aydınlatma Metni
                      </Link>
                      &apos;ni inceleyebilirsiniz.
                    </p>
                  </div>
                </div>

                {/* Equal-prominence Accept / Reject + Preferences per KVKK guidelines */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[10px] border border-[#05192D]/15 bg-transparent px-3 text-xs font-semibold text-neutral-600 hover:border-[#05192D]/35 hover:text-[#05192D] transition-colors cursor-pointer"
                  >
                    <Settings2 className="h-3.5 w-3.5" />
                    Tercihler
                  </button>
                  <button
                    type="button"
                    onClick={handleOnlyNecessary}
                    className="btn-sc-secondary inline-flex h-9 flex-1 sm:flex-none items-center justify-center px-3.5 text-xs whitespace-nowrap cursor-pointer"
                  >
                    Yalnızca Zorunlu
                  </button>
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="btn-sc-primary inline-flex h-9 flex-1 sm:flex-none items-center justify-center px-4 text-xs whitespace-nowrap cursor-pointer"
                  >
                    Tümünü Kabul Et
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      {/* Granular Cookie Preferences Modal */}
      <AnimatePresence>
        {settingsOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Çerez Tercihlerini Yönet"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSettingsOpen(false);
            }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#05192D]/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22 }}
              className="w-full max-w-lg rounded-2xl border border-[#05192D]/12 bg-white p-5 sm:p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4 border-b border-neutral-950/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7] border border-sky-200/70">
                    <ShieldCheck className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#05192D]">
                      Çerez Tercihlerini Yönet
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Onayınızı dilediğiniz zaman güncelleyebilirsiniz.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  aria-label="Kapat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-[#05192D] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3">
                {/* Necessary */}
                <div className="flex items-start justify-between gap-4 rounded-xl border border-neutral-950/8 bg-[#F8F7F4] p-3.5">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#05192D]">
                      Zorunlu Çerezler
                    </p>
                    <p className="text-xs leading-relaxed text-neutral-600">
                      Sitenin temel işlevleri, güvenlik ve form gönderimi için gereklidir; kapatılamaz.
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-1 text-[11px] font-semibold text-emerald-700">
                    Her Zaman Aktif
                  </span>
                </div>

                {/* Analytics */}
                <div className="flex items-start justify-between gap-4 rounded-xl border border-neutral-950/8 bg-white p-3.5">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#05192D]">
                      Performans &amp; Analitik Çerezleri
                    </p>
                    <p className="text-xs leading-relaxed text-neutral-600">
                      Ziyaret istatistiklerini anonim olarak ölçerek site deneyimini geliştirmemize yardımcı olur.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={analytics}
                    onClick={() => setAnalytics((v) => !v)}
                    className={cn(
                      "relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer",
                      analytics ? "bg-[#0284C7]" : "bg-neutral-300"
                    )}
                  >
                    <span
                      className={cn(
                        "inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform",
                        analytics ? "translate-x-[22px]" : "translate-x-[3px]"
                      )}
                    />
                  </button>
                </div>

                {/* Marketing */}
                <div className="flex items-start justify-between gap-4 rounded-xl border border-neutral-950/8 bg-white p-3.5">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#05192D]">
                      Pazarlama &amp; Hedefleme Çerezleri
                    </p>
                    <p className="text-xs leading-relaxed text-neutral-600">
                      İlgi alanlarınıza uygun kampanya ve duyuru gösterimi için açık rızanızla kullanılır.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={marketing}
                    onClick={() => setMarketing((v) => !v)}
                    className={cn(
                      "relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer",
                      marketing ? "bg-[#0284C7]" : "bg-neutral-300"
                    )}
                  >
                    <span
                      className={cn(
                        "inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform",
                        marketing ? "translate-x-[22px]" : "translate-x-[3px]"
                      )}
                    />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-neutral-950/10 pt-4">
                <button
                  type="button"
                  onClick={handleOnlyNecessary}
                  className="btn-sc-secondary inline-flex h-9 items-center justify-center px-3.5 text-xs cursor-pointer"
                >
                  Yalnızca Zorunlu
                </button>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="btn-sc-primary inline-flex h-9 items-center justify-center px-4 text-xs cursor-pointer"
                >
                  Tercihlerimi Kaydet
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
