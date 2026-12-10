import type { Metadata } from "next";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/site/cookie-settings-button";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description:
    "Stone Couper web sitesinde kullanılan çerez türleri ve 6698 sayılı KVKK kapsamında çerez tercih yönetimi.",
  alternates: {
    canonical: "/cerez-politikasi",
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20 space-y-8">
      <div className="space-y-3 border-b border-neutral-950/10 pb-6">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
          Gizlilik &amp; Çerezler
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#05192D]">
          Çerez Politikası
        </h1>
        <p className="text-sm text-neutral-500">
          Son güncelleme: 2026 · STONE COUPER
        </p>
      </div>

      <div className="space-y-7 text-sm sm:text-[15px] leading-relaxed text-neutral-700">
        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#05192D]">
            1. Çerez (Cookie) Nedir?
          </h2>
          <p>
            Çerezler, ziyaret ettiğiniz web siteleri tarafından tarayıcınız aracılığıyla cihazınıza kaydedilen küçük metin dosyalarıdır. Sitenin doğru çalışması, güvenliğinin sağlanması ve kullanıcı tercihlerinin hatırlanması amacıyla kullanılır.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#05192D]">
            2. Sitemizde Kullanılan Çerez Türleri
          </h2>
          <div className="space-y-3">
            <div className="rounded-xl border border-neutral-950/10 bg-white/80 p-4 space-y-1">
              <h3 className="font-semibold text-[#05192D]">Zorunlu Çerezler</h3>
              <p className="text-xs sm:text-sm text-neutral-600">
                Web sitesinin temel fonksiyonlarının, sayfa geçişlerinin, güvenlik kontrollerinin ve çerez onay tercihinizin çalışması için mutlaka gereklidir. Açık rıza gerektirmez.
              </p>
            </div>
            <div className="rounded-xl border border-neutral-950/10 bg-white/80 p-4 space-y-1">
              <h3 className="font-semibold text-[#05192D]">Performans &amp; Analitik Çerezleri</h3>
              <p className="text-xs sm:text-sm text-neutral-600">
                Ziyaretçi trafiğini anonim olarak ölçmek ve site performansını iyileştirmek amacıyla yalnızca açık rızanız bulunması halinde kullanılır.
              </p>
            </div>
            <div className="rounded-xl border border-neutral-950/10 bg-white/80 p-4 space-y-1">
              <h3 className="font-semibold text-[#05192D]">Pazarlama &amp; Hedefleme Çerezleri</h3>
              <p className="text-xs sm:text-sm text-neutral-600">
                İlgi alanlarınıza uygun içerik ve duyuruların sunulması için yalnızca açık rızanızla etkinleştirilir; onay vermemeniz halinde hiçbir pazarlama çerezi yerleştirilmez.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#05192D]">
            3. Çerez Tercihlerinizi Nasıl Yönetebilirsiniz?
          </h2>
          <p>
            Sitemize ilk girişinizde karşınıza çıkan çerez bildiriminden veya aşağıdaki düğmeye tıklayarak dilediğiniz zaman çerez tercihlerinizi güncelleyebilir, daha önce verdiğiniz açık rızayı geri çekebilirsiniz. Ayrıca tarayıcınızın gizlilik ayarlarından da çerezleri silebilir veya engelleyebilirsiniz.
          </p>
          <div>
            <CookieSettingsButton className="btn-sc-primary inline-flex h-10 items-center justify-center px-5 text-xs cursor-pointer" />
          </div>
        </section>

        <div className="flex flex-wrap gap-4 border-t border-neutral-950/10 pt-6 text-xs font-semibold">
          <Link href="/kvkk" className="text-[#0284C7] hover:text-[#05192D]">
            KVKK Aydınlatma Metni →
          </Link>
          <Link href="/privacy" className="text-[#0284C7] hover:text-[#05192D]">
            Gizlilik Politikası →
          </Link>
        </div>
      </div>
    </div>
  );
}
