"use client";

import { openCookieSettings } from "@/components/site/cookie-consent";

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className={className}
    >
      Çerez Tercihleri
    </button>
  );
}
