import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  getPageBySlug,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/content/queries";
import { Reveal } from "@/components/motion/reveal";
import { PendulumHero } from "@/components/site/pendulum-hero";
import { DeviceShowcase } from "@/components/site/computer-screen";

export const metadata: Metadata = {
  title: {
    absolute: "Stone Couper | İşletmelere Özel Yazılım ve Dijital Çözümler",
  },
  description:
    "Stone Couper; işletmelere özel dijital vitrin, e-ticaret, satış, ciro takibi, ön muhasebe ve yönetim sistemleri geliştiren yazılım ve teknoloji şirketidir.",
  alternates: {
    canonical: "/",
  },
};

const HOME_SOLUTIONS = [
  {
    id: "packages" as const,
    eyebrow: "Windows & macOS",
    title: "Masaüstü Yönetim Sistemleri",
    description:
      "Bilgisayarlarda doğrudan çalışan, yüksek hızlı, çevrimdışı destekli ve donanımla entegre kurumsal masaüstü yönetim yazılımları.",
    scope: ["Çevrimdışı Çalışma", "Barkod & POS", "Stok & Muhasebe"],
    href: "/proje-baslat/masaustu",
  },
  {
    id: "mobile" as const,
    eyebrow: "iOS & Android",
    title: "Bireysel Mobil Uygulama Çözümleri",
    description:
      "İhtiyacınıza özel tasarlanan hızlı, modern ve güvenilir mobil uygulamalar; işletme yönetim paneliyle tam senkronize.",
    scope: ["Native Deneyim", "Anlık Bildirim", "Panel Entegrasyonu"],
    href: "/proje-baslat/mobil",
  },
  {
    id: "web" as const,
    eyebrow: "Web & Yönetim Paneli",
    title: "Web Sitesi Çözümleri",
    description:
      "Markanıza özel, hızlı açılan, mobil uyumlu ve kişiye özel yönetim panelli modern web siteleri ve web uygulamaları.",
    scope: ["Özel Arayüz", "Yönetim Paneli", "SEO & Performans"],
    href: "/proje-baslat/web",
  },
];

function SolutionEmblem({ type }: { type: "packages" | "mobile" | "web" }) {
  if (type === "packages") {
    // Realistic miniature iPad / Pro Tablet running a live business dashboard
    return (
      <div className="relative flex h-[74px] items-center transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="relative w-[96px] rounded-[11px] bg-gradient-to-b from-[#d9dde4] via-[#aeb5c2] to-[#7d8492] p-[2px] shadow-[0_14px_26px_-8px_rgba(5,25,45,0.34),0_4px_10px_-4px_rgba(5,25,45,0.18)]">
          <div className="rounded-[9.5px] bg-[#0a0c10] p-[3px]">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6.5px] bg-[#F6F5F1] flex">
              {/* Mini dark sidebar */}
              <div className="w-[22%] bg-[#05192D] p-[3px] flex flex-col gap-[3px]">
                <div className="h-[3px] w-full rounded-full bg-sky-400/90" />
                <div className="h-[2px] w-3/4 rounded-full bg-white/35" />
                <div className="h-[2px] w-4/5 rounded-full bg-white/25" />
                <div className="h-[2px] w-2/3 rounded-full bg-white/25" />
                <div className="mt-auto h-[2.5px] w-2/3 rounded-full bg-emerald-400/80" />
              </div>
              {/* Dashboard main panel */}
              <div className="flex-1 p-[4px] flex flex-col justify-between bg-gradient-to-br from-white to-[#F2F1EC]">
                <div className="flex items-center justify-between">
                  <div className="h-[3px] w-7 rounded-full bg-[#05192D]/80" />
                  <div className="h-[4px] w-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <div className="h-[2px] w-[2px] rounded-full bg-emerald-600" />
                  </div>
                </div>
                {/* KPI mini tiles */}
                <div className="grid grid-cols-2 gap-[3px]">
                  <div className="rounded-[2.5px] bg-white p-[2.5px] shadow-[0_1px_2px_rgba(5,25,45,0.08)] border border-neutral-200/80">
                    <div className="h-[2px] w-3 rounded bg-neutral-300 mb-[2px]" />
                    <div className="h-[3.5px] w-5 rounded bg-[#05192D]" />
                  </div>
                  <div className="rounded-[2.5px] bg-white p-[2.5px] shadow-[0_1px_2px_rgba(5,25,45,0.08)] border border-neutral-200/80">
                    <div className="h-[2px] w-3 rounded bg-neutral-300 mb-[2px]" />
                    <div className="h-[3.5px] w-4 rounded bg-[#0284C7]" />
                  </div>
                </div>
                {/* Mini revenue bars */}
                <div className="flex items-end gap-[2.5px] h-[16px] pt-[2px] px-[2px] rounded-[2.5px] bg-white/90 border border-neutral-200/70">
                  <div className="flex-1 h-[45%] rounded-t-[1px] bg-[#05192D]/25" />
                  <div className="flex-1 h-[68%] rounded-t-[1px] bg-[#05192D]/40" />
                  <div className="flex-1 h-[55%] rounded-t-[1px] bg-[#05192D]/30" />
                  <div className="flex-1 h-[88%] rounded-t-[1px] bg-[#0284C7]" />
                  <div className="flex-1 h-[74%] rounded-t-[1px] bg-[#05192D]/70" />
                  <div className="flex-1 h-[96%] rounded-t-[1px] bg-[#05192D]" />
                </div>
              </div>
              {/* Glass specular sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/35"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "mobile") {
    // Realistic miniature brushed-titanium iPhone with Dynamic Island & live app UI
    return (
      <div className="relative flex h-[74px] items-center pl-1 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="relative">
          {/* Physical side buttons */}
          <div className="absolute -left-[1.5px] top-[15px] h-[7px] w-[1.5px] rounded-l bg-[#6b707c]" />
          <div className="absolute -left-[1.5px] top-[25px] h-[10px] w-[1.5px] rounded-l bg-[#6b707c]" />
          <div className="absolute -right-[1.5px] top-[20px] h-[12px] w-[1.5px] rounded-r bg-[#6b707c]" />

          <div className="w-[40px] rounded-[11px] bg-gradient-to-b from-[#a7adb9] via-[#5e6470] to-[#2e323a] p-[1.8px] shadow-[0_14px_26px_-6px_rgba(5,25,45,0.42),0_4px_10px_-3px_rgba(5,25,45,0.22)]">
            <div className="rounded-[9.5px] bg-[#060709] p-[2.5px]">
              <div className="relative aspect-[9/19.2] w-full overflow-hidden rounded-[7.5px] bg-gradient-to-b from-[#FAF9F6] to-white p-[3.5px] flex flex-col justify-between">
                {/* Dynamic Island */}
                <div className="mx-auto h-[3.5px] w-[13px] rounded-full bg-[#050608] flex items-center justify-end pr-[1.5px]">
                  <div className="h-[1.5px] w-[1.5px] rounded-full bg-[#1e3a5f]" />
                </div>

                {/* Mini app UI */}
                <div className="space-y-[3.5px] my-auto pt-[2px]">
                  <div className="rounded-[3.5px] bg-gradient-to-br from-[#05192D] to-[#0E3A5D] p-[3px] shadow-sm">
                    <div className="h-[2px] w-4 rounded bg-sky-300/80 mb-[2px]" />
                    <div className="h-[3px] w-6 rounded bg-white/90" />
                  </div>
                  <div className="grid grid-cols-2 gap-[2.5px]">
                    <div className="h-[11px] rounded-[3px] bg-sky-50 border border-sky-200/80" />
                    <div className="h-[11px] rounded-[3px] bg-neutral-100 border border-neutral-200/80" />
                  </div>
                  <div className="space-y-[2px] pt-[1px]">
                    <div className="h-[2.5px] w-full rounded bg-[#05192D]/15" />
                    <div className="h-[2.5px] w-3/4 rounded bg-[#05192D]/10" />
                  </div>
                </div>

                {/* Home indicator */}
                <div className="mx-auto h-[1.5px] w-[12px] rounded-full bg-[#05192D]/30" />

                {/* Glass reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/40"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Realistic miniature anodized-aluminum Studio Display monitor
  return (
    <div className="relative flex h-[74px] flex-col items-center justify-center transition-transform duration-500 ease-out group-hover:-translate-y-1">
      <div className="w-[100px] rounded-[9px] bg-gradient-to-b from-[#e4e7ed] via-[#bec4cf] to-[#9198a6] p-[2px] shadow-[0_14px_26px_-8px_rgba(5,25,45,0.34),0_4px_8px_-3px_rgba(5,25,45,0.16)]">
        <div className="rounded-[7.2px] bg-[#08090c] p-[3px]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-gradient-to-br from-[#FAF9F6] to-white p-[4px] flex flex-col justify-between">
            {/* Mini website top bar */}
            <div className="flex items-center justify-between border-b border-neutral-200/80 pb-[2.5px]">
              <div className="h-[2.5px] w-5 rounded-full bg-[#05192D]" />
              <div className="flex gap-[2px]">
                <div className="h-[2px] w-2.5 rounded-full bg-neutral-300" />
                <div className="h-[2px] w-2.5 rounded-full bg-neutral-300" />
                <div className="h-[2px] w-2.5 rounded-full bg-[#0284C7]/70" />
              </div>
            </div>
            {/* Mini website hero */}
            <div className="grid grid-cols-12 gap-[4px] my-auto pt-[2px]">
              <div className="col-span-7 flex flex-col justify-center gap-[2.5px]">
                <div className="h-[3.5px] w-full rounded bg-[#05192D]" />
                <div className="h-[2.5px] w-4/5 rounded bg-neutral-400/70" />
                <div className="mt-[2px] h-[4.5px] w-7 rounded-full bg-[#0284C7]" />
              </div>
              <div className="col-span-5 rounded-[3px] bg-gradient-to-br from-[#05192D] via-[#0B2A48] to-[#0284C7] p-[3px] flex flex-col justify-end">
                <div className="h-[2px] w-4 rounded bg-white/75" />
              </div>
            </div>
            {/* Mini website footer strip */}
            <div className="grid grid-cols-3 gap-[2.5px]">
              <div className="h-[4px] rounded-[1.5px] bg-neutral-200/75" />
              <div className="h-[4px] rounded-[1.5px] bg-neutral-200/75" />
              <div className="h-[4px] rounded-[1.5px] bg-sky-100" />
            </div>
            {/* Screen glare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/35"
            />
          </div>
        </div>
      </div>
      {/* Aluminum stand neck & beveled base */}
      <div className="h-[9px] w-[15px] bg-gradient-to-r from-[#878e9b] via-[#eef0f4] to-[#878e9b] shadow-inner" />
      <div className="h-[3.5px] w-[42px] rounded-full bg-gradient-to-b from-[#d8dce4] to-[#8d94a1] shadow-[0_3px_6px_rgba(5,25,45,0.22)]" />
    </div>
  );
}

function extractPhoneImg(content?: string | null): string | undefined {
  if (!content) return undefined;
  const match = content.match(/^PHONE_IMAGE:\s*(.+)$/m);
  return match?.[1]?.trim() || undefined;
}

export default async function HomePage() {
  const [homePage, projects, settings] = await Promise.all([
    getPageBySlug("home"),
    getPublishedProjects(),
    getSiteSettings(),
  ]);

  const content = homePage?.content ?? {};
  const heroBadge = "İşinize Özel Dijital Sistemler";
  const heroSubtitle =
    "İşletmenize özel hazırladığımız yazılım paketlerini ve canlı demoları keşfedin.";
  const heroPrimaryCta = content.heroPrimaryCta || "Mesaj Bırakın";
  const heroSecondaryCta = content.heroSecondaryCta || "Ürünleri İncele";

  const showcaseProjects = projects.slice(0, 4);

  return (
    <div className="relative -mt-[60px] lg:-mt-20">
      {/* 1. PENDULUM HERO */}
      <PendulumHero
        badge={heroBadge}
        subtitle={heroSubtitle}
        primaryCta={heroPrimaryCta}
        secondaryCta={heroSecondaryCta}
      />

      {/* 2. ÜRÜNLERİMİZ (Yaptığımız & Sattığımız Ürünler + Kullananlar) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#05192D] sm:text-4xl">
                Yaptığımız İşler
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#05192D] transition-colors"
            >
              Tüm Projeler &amp; Kullananlar
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {showcaseProjects.length > 0 ? (
          <Reveal delay={0.08}>
            <div className="mt-8 sm:mt-10 space-y-6 sm:space-y-8">
              {showcaseProjects.map((project) => {
                const cleanHost = (project.project_url || "").replace(
                  /^https?:\/\//,
                  ""
                );
                const phoneImg =
                  extractPhoneImg(project.content) ||
                  "/images/showcase/astel.webp";
                const tags =
                  project.technologies && project.technologies.length > 0
                    ? project.technologies
                    : ["Kurumsal Vitrin", "Özel Yönetim Paneli"];
                return (
                  <div
                    key={project.id}
                    className="grid grid-cols-1 items-center gap-7 sm:gap-10 rounded-2xl sm:rounded-3xl border border-neutral-950/10 bg-white/90 p-5 sm:p-10 lg:p-12 lg:grid-cols-12 shadow-[0_12px_40px_rgba(5,25,45,0.04)]"
                  >
                    <div className="lg:col-span-7">
                      <DeviceShowcase
                        imageUrl={project.image_url || "/images/showcase/aspc.webp"}
                        phoneImageUrl={phoneImg}
                        title={project.title}
                        subtitle={cleanHost || project.category}
                      />
                    </div>
                    <div className="lg:col-span-5 space-y-5">
                      <div className="flex items-center gap-3">
                        <span className="h-[1px] w-6 bg-neutral-400" />
                        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-500">
                          {project.category}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#05192D] leading-snug">
                          {project.title}
                        </h3>
                        {project.project_url ? (
                          <a
                            href={project.project_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#0284C7] hover:text-[#05192D] transition-colors border-b border-[#0284C7]/30 hover:border-[#05192D] pb-0.5"
                          >
                            {cleanHost}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : null}
                      </div>

                      <p className="text-sm leading-relaxed text-neutral-600">
                        {project.short_description}
                      </p>

                      <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-neutral-950/10 pt-4">
                        {tags.slice(0, 6).map((label) => (
                          <div key={label} className="flex items-center gap-2.5">
                            <span className="h-1 w-1 rounded-full bg-[#05192D]/40 shrink-0" />
                            <span className="text-[13px] font-medium text-[#05192D]">
                              {label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        ) : (
          <Reveal delay={0.08}>
            <div className="mt-8 sm:mt-10 space-y-6 sm:space-y-8">
              <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 rounded-2xl sm:rounded-3xl border border-neutral-950/10 bg-white/90 p-5 sm:p-10 lg:p-12 lg:grid-cols-12 shadow-[0_12px_40px_rgba(5,25,45,0.04)]">
                <div className="lg:col-span-7">
                  <DeviceShowcase
                    imageUrl="/images/showcase/aspc.webp"
                    phoneImageUrl="/images/showcase/astel.webp"
                    title="Arda Ressmi Erkek Kuaförü"
                    subtitle="www.ardaressmi.com"
                  />
                </div>
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="h-[1px] w-6 bg-neutral-400" />
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-500">
                      Kuaför Ürünü
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#05192D] leading-snug">
                      Arda Ressmi Erkek Kuaförü
                    </h3>
                    <a
                      href="https://www.ardaressmi.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#0284C7] hover:text-[#05192D] transition-colors border-b border-[#0284C7]/30 hover:border-[#05192D] pb-0.5"
                    >
                      www.ardaressmi.com
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <p className="text-sm leading-relaxed text-neutral-600">
                    Markaya özel kurumsal vitrin tasarımı, online randevu sistemi, günlük/aylık ciro takibi ve kişiye özel yönetim paneliyle uçtan uca geliştirilen web ve mobil uyumlu dijital platform.
                  </p>

                  <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-neutral-950/10 pt-4">
                    {[
                      "Kurumsal Vitrin",
                      "Randevu Sistemi",
                      "Ciro Takibi",
                      "Özel Yönetim Paneli",
                    ].map((label) => (
                      <div key={label} className="flex items-center gap-2.5">
                        <span className="h-1 w-1 rounded-full bg-[#05192D]/40 shrink-0" />
                        <span className="text-[13px] font-medium text-[#05192D]">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 rounded-2xl sm:rounded-3xl border border-neutral-950/10 bg-white/90 p-5 sm:p-10 lg:p-12 lg:grid-cols-12 shadow-[0_12px_40px_rgba(5,25,45,0.04)]">
                <div className="lg:col-span-7">
                  <DeviceShowcase
                    imageUrl="/images/showcase/mkpc.webp"
                    phoneImageUrl="/images/showcase/mktel.webp"
                    title="Mustafa Kemal Hair Studio"
                    subtitle="www.mustafakemalhairstudio.com"
                  />
                </div>
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="h-[1px] w-6 bg-neutral-400" />
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-neutral-500">
                      Kuaför Ürünü
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#05192D] leading-snug">
                      Mustafa Kemal Hair Studio
                    </h3>
                    <a
                      href="https://www.mustafakemalhairstudio.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#0284C7] hover:text-[#05192D] transition-colors border-b border-[#0284C7]/30 hover:border-[#05192D] pb-0.5"
                    >
                      www.mustafakemalhairstudio.com
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <p className="text-sm leading-relaxed text-neutral-600">
                    Marka kimliğini öne çıkaran modern tanıtım vitrininin arkasında; işletmenin tüm operasyonunu tek merkezden yöneten kapsamlı randevu sistemi, detaylı ciro takibi ve müşteri yönetimi altyapısı yer alıyor.
                  </p>

                  <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-neutral-950/10 pt-4">
                    {[
                      "Kurumsal Kimlik",
                      "Randevu Sistemi",
                      "Ciro Takibi",
                      "Müşteri Yönetimi",
                    ].map((label) => (
                      <div key={label} className="flex items-center gap-2.5">
                        <span className="h-1 w-1 rounded-full bg-[#05192D]/40 shrink-0" />
                        <span className="text-[13px] font-medium text-[#05192D]">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </section>

      {/* 3. ÜRÜNLER — modern, derinlikli ve yalın vitrin */}
      <section
        id="services-section"
        className="border-y border-[#05192D]/8 bg-white/35 backdrop-blur-[2px]"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          <Reveal>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#05192D]/50">
                  Ürünler
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#05192D] sm:text-5xl">
                  <span className="text-[#05192D]/40">Hazır sistemler,</span>
                  <br />
                  size özel çözümler.
                </h2>
              </div>

              <div className="flex flex-col items-start gap-5 lg:max-w-sm lg:items-end lg:text-right">
                <p className="text-[15px] leading-relaxed text-neutral-600">
                  Sektörünüze hazır yazılım paketlerinden bireysel mobil uygulama ve web çözümlerine kadar; işinizi tek merkezden yöneten sistemler.
                </p>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 border-b border-[#05192D]/30 pb-1 text-sm font-medium text-[#05192D] transition-colors hover:border-[#05192D]"
                >
                  Tüm Ürünleri İncele
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-3">
            {HOME_SOLUTIONS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06} className="flex">
                <Link
                  href={item.href}
                  className="group relative flex w-full flex-col justify-between gap-10 overflow-hidden rounded-[26px] border border-[#05192D]/10 bg-white/80 p-8 shadow-[0_1px_2px_rgba(5,25,45,0.03),0_14px_34px_-18px_rgba(5,25,45,0.10)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#05192D]/20 hover:bg-white hover:shadow-[0_24px_50px_-22px_rgba(5,25,45,0.18)] sm:p-9"
                >
                  <div className="space-y-7">
                    <div className="flex items-start justify-between gap-4">
                      <SolutionEmblem type={item.id} />

                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#05192D]/10 bg-[#F6F5F1]/70 text-[#05192D]/50 transition-all duration-300 group-hover:border-[#05192D] group-hover:bg-[#05192D] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <div className="space-y-3">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#0284C7]">
                        {item.eyebrow}
                      </p>
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#05192D]">
                        {item.title}
                      </h3>
                      <p className="text-[14.5px] leading-relaxed text-neutral-600">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#05192D]/8 pt-5 text-xs font-medium text-[#05192D]/60">
                    {item.scope.map((tag, tagIdx) => (
                      <span key={tag} className="inline-flex items-center gap-2.5">
                        {tagIdx > 0 && (
                          <span aria-hidden="true" className="text-[#05192D]/25">
                            ·
                          </span>
                        )}
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. İLETİŞİM CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="rounded-2xl sm:rounded-3xl bg-[#05192D] p-6 sm:p-12 lg:p-14 text-white flex flex-col items-start justify-between gap-6 sm:gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-2.5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white lg:text-4xl">
                {content.ctaTitle || "Projeniz için doğrudan iletişime geçin."}
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                {settings.contact_phone
                  ? `Bizi ${settings.contact_phone} numarasından arayabilir veya mesaj bırakabilirsiniz.`
                  : "İletişim sayfasından hızlıca mesaj bırakabilirsiniz."}
              </p>
            </div>
            <Link
              href="/contact"
              className="btn-sc-light group inline-flex h-11 w-full sm:w-auto shrink-0 items-center justify-center gap-2.5 px-7 text-sm"
            >
              Mesaj Bırakın
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
