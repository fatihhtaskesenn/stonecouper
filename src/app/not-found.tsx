import Link from "next/link";
import { ArrowLeft, Compass, Layers, Mail } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F6F5F1] px-5 py-16 text-[#05192D]">
      {/* Subtle architectural background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#DEC17A]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-1/4 h-[360px] w-[360px] rounded-full bg-[#0284C7]/10 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-xl">
        {/* Top Brand Logo */}
        <div className="mb-4 flex justify-center">
          <Link
            href="/"
            aria-label="STONE COUPER Ana Sayfa"
            className="block -my-10 sm:-my-12 transition-opacity hover:opacity-85"
          >
            <BrandLogo
              variant="light-bg"
              size="lg"
              priority
              className="[&_img]:!h-44 sm:[&_img]:!h-56"
            />
          </Link>
        </div>

        {/* Main Editorial Card */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#05192D]/10 bg-white/90 p-8 sm:p-11 text-center shadow-[0_28px_70px_-28px_rgba(5,25,45,0.18)] backdrop-blur-md">
          {/* Subtle top gold/forest trim */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#143528] via-[#DEC17A] to-[#05192D]"
          />

          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#143528]/20 bg-[#143528]/[0.05] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#143528]">
            <Compass className="h-3.5 w-3.5 text-[#9A7422]" />
            Hata Kodu · 404
          </div>

          <p
            aria-hidden="true"
            className="font-[family-name:var(--font-display)] text-[84px] sm:text-[112px] font-bold leading-none tracking-[-0.06em] text-transparent bg-clip-text bg-gradient-to-b from-[#05192D] via-[#0E281E] to-[#05192D]/35 select-none"
          >
            404
          </p>

          <h1 className="mt-3 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#05192D]">
            Aradığınız sayfa bulunamadı
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm sm:text-[15px] leading-relaxed text-neutral-600">
            Ulaşmaya çalıştığınız bağlantı kaldırılmış, taşınılmış veya hatalı
            yazılmış olabilir. Aşağıdaki kısayollardan devam edebilirsiniz.
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#05192D] px-6 text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(5,25,45,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#0b2a4a]"
            >
              <ArrowLeft className="h-4 w-4 text-[#DEC17A]" />
              Ana Sayfaya Dön
            </Link>

            <Link
              href="/services"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#05192D]/15 bg-[#FAF9F6] px-5 text-sm font-semibold text-[#05192D] transition-all hover:border-[#0284C7]/45 hover:bg-white hover:text-[#0284C7]"
            >
              <Layers className="h-4 w-4 text-[#0284C7]" />
              Ürünlerimiz
            </Link>

            <Link
              href="/contact"
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#05192D]/15 bg-[#FAF9F6] px-5 text-sm font-semibold text-[#05192D] transition-all hover:border-[#143528]/45 hover:bg-white hover:text-[#143528]"
            >
              <Mail className="h-4 w-4 text-[#143528]" />
              İletişim
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center font-mono text-[11px] tracking-[0.16em] text-neutral-400 uppercase">
          STONE COUPER · İşletmelere Özel Dijital Sistemler
        </p>
      </div>
    </div>
  );
}
