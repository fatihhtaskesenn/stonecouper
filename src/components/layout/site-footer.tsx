import Link from "next/link";
import { BrandLogo } from "./brand-logo";
import { CookieSettingsButton } from "@/components/site/cookie-settings-button";
import type { SiteSettings } from "@/types/database";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const year = 2026;

  return (
    <footer className="border-t border-neutral-950/10 bg-[#ECEAE4]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-4">
            <Link href="/" aria-label="STONE COUPER">
              <BrandLogo
                variant="light-bg"
                size="md"
                logoUrl={settings.logo_url}
                logoWhiteUrl={settings.logo_white_url}
              />
            </Link>
            <p className="text-sm leading-relaxed text-neutral-600">
              {settings.footer_text}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:flex sm:gap-16">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#05192D]">
                Sayfalar
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>
                  <Link href="/" className="hover:text-[#0284C7] transition-colors">
                    Ana Sayfa
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-[#0284C7] transition-colors">
                    Ürünler
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-[#0284C7] transition-colors">
                    Projeler
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#0284C7] transition-colors">
                    İletişim
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#05192D]">
                İletişim
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                {settings.contact_phone ? (
                  <li>
                    <a
                      href={`tel:${settings.contact_phone.replace(/\s+/g, "")}`}
                      className="font-medium text-[#05192D] hover:text-[#0284C7] transition-colors"
                    >
                      {settings.contact_phone}
                    </a>
                  </li>
                ) : null}
                <li>
                  <a
                    href={`mailto:${settings.contact_email || "stonecouper0@gmail.com"}`}
                    className="hover:text-[#0284C7] transition-colors"
                  >
                    {settings.contact_email || "stonecouper0@gmail.com"}
                  </a>
                </li>
                <li>
                  <a
                    href={settings.social_links?.instagram || "https://www.instagram.com/stonecouper/"}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#0284C7] transition-colors"
                  >
                    Instagram (@stonecouper)
                  </a>
                </li>
                {settings.contact_address ? <li>{settings.contact_address}</li> : null}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-neutral-950/10 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>© {year} STONE COUPER. Tüm hakları saklıdır.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/kvkk" className="hover:text-[#05192D] transition-colors">
              KVKK Aydınlatma Metni
            </Link>
            <Link href="/cerez-politikasi" className="hover:text-[#05192D] transition-colors">
              Çerez Politikası
            </Link>
            <Link href="/privacy" className="hover:text-[#05192D] transition-colors">
              Gizlilik Politikası
            </Link>
            <Link href="/terms" className="hover:text-[#05192D] transition-colors">
              Kullanım Koşulları
            </Link>
            <CookieSettingsButton className="font-medium text-[#0284C7] hover:text-[#05192D] transition-colors cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
