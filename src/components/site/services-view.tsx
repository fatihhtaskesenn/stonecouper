import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectorPackages } from "@/components/site/sector-packages";

const CUSTOM_SOLUTIONS = [
  {
    briefType: "mobil" as const,
    eyebrow: "iOS & Android",
    title: "Bireysel Mobil Uygulama Çözümleri",
    description:
      "Fikrinize veya işinize özel, iOS ve Android cihazlarda akıcı çalışan native hissiyatlı mobil uygulamalar geliştiriyoruz.",
    benefits: [
      "iOS ve Android uyumlu modern arayüz ve yüksek performans",
      "Kullanıcı girişi, bildirimler ve güvenli veri yönetimi",
      "App Store & Google Play yayınlama desteği",
      "İşletme ve muhasebe paneliyle tam senkronize çalışma",
    ],
    visual: "phone" as const,
  },
  {
    briefType: "web" as const,
    eyebrow: "Web & Otomasyon",
    title: "Özel Web Sitesi & İş Yazılımı Çözümleri",
    description:
      "Standart paketlerin dışındaki özel iş akışlarınız için sıfırdan tasarlanan web uygulamaları ve otomasyon sistemleri üretiyoruz.",
    benefits: [
      "Mobil, tablet ve masaüstünde kusursuz görünüm",
      "Yüksek hız, SEO ve Google uyumlu yapı",
      "Özel API, pazaryeri ve ödeme sistemi entegrasyonları",
      "Tam kontrollü admin, stok ve ciro muhasebe altyapısı",
    ],
    visual: "monitor" as const,
  },
  {
    briefType: "masaustu" as const,
    eyebrow: "Windows & macOS",
    title: "Masaüstü Yazılım Çözümleri",
    description:
      "Bilgisayarlarda doğrudan çalışan, yüksek hızlı, çevrimdışı destekli ve donanımla entegre özel masaüstü yazılımları geliştiriyoruz.",
    benefits: [
      "Windows ve macOS uyumlu yüksek performanslı yerel uygulamalar",
      "İnternetsiz (çevrimdışı) çalışma ve otomatik veri senkronizasyonu",
      "Barkod okuyucu, fiş/etiket yazıcı ve POS donanım entegrasyonu",
      "Kasa, stok, üretim ve muhasebe süreçlerine özel yetkilendirme",
    ],
    visual: "laptop" as const,
  },
];

function MiniDeviceVisual({ type }: { type: "phone" | "monitor" | "laptop" }) {
  if (type === "phone") {
    return (
      <div className="relative inline-flex items-center">
        <div className="w-11 rounded-[14px] bg-gradient-to-b from-[#8b909b] via-[#4b4f58] to-[#2c2f36] p-[1.5px] shadow-[0_12px_24px_-6px_rgba(5,25,45,0.35)]">
          <div className="rounded-[12.5px] bg-[#060709] p-[2.5px]">
            <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[10px] bg-gradient-to-b from-[#F4F3EF] to-white p-1 flex flex-col justify-between">
              <div className="mx-auto h-1 w-4 rounded-full bg-[#050608]" />
              <div className="space-y-1 my-auto">
                <div className="h-2.5 rounded bg-[#05192D]" />
                <div className="h-2.5 rounded bg-sky-100 border border-sky-200" />
              </div>
              <div className="mx-auto h-[1.5px] w-3 rounded-full bg-neutral-900/30" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "laptop") {
    return (
      <div className="inline-flex flex-col items-center">
        <div className="w-20 rounded-t-[8px] rounded-b-[2px] bg-gradient-to-b from-[#d8dce3] via-[#b8bec9] to-[#949aa6] p-[1.5px] pb-[1px] shadow-[0_14px_28px_-8px_rgba(5,25,45,0.3)]">
          <div className="rounded-t-[6.5px] rounded-b-[1px] bg-[#090a0d] p-1">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-gradient-to-br from-[#F4F3EF] to-white flex">
              <div className="w-[26%] bg-[#05192D] p-[2.5px] flex flex-col gap-[2px]">
                <div className="flex gap-[1.5px]">
                  <span className="h-[2px] w-[2px] rounded-full bg-rose-400/90" />
                  <span className="h-[2px] w-[2px] rounded-full bg-amber-300/90" />
                  <span className="h-[2px] w-[2px] rounded-full bg-emerald-400/90" />
                </div>
                <div className="h-[2px] w-full rounded bg-sky-400/80 mt-[2px]" />
                <div className="h-[1.5px] w-3/4 rounded bg-white/30" />
                <div className="h-[1.5px] w-4/5 rounded bg-white/20" />
              </div>
              <div className="flex-1 p-[3px] flex flex-col justify-between">
                <div className="h-[2.5px] w-7 rounded bg-[#05192D]/80" />
                <div className="grid grid-cols-2 gap-[2px]">
                  <div className="h-3 rounded-[2px] bg-[#05192D]/10" />
                  <div className="h-3 rounded-[2px] bg-[#0284C7]/25" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[3.5px] w-[90px] rounded-t-[1px] rounded-b-[5px] bg-gradient-to-b from-[#e4e7ed] via-[#c1c7d2] to-[#8d939e] shadow-[0_3px_6px_rgba(5,25,45,0.22)]">
          <div className="mx-auto h-[1.5px] w-4 rounded-b bg-[#8d939e]" />
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col items-center">
      <div className="w-20 rounded-[10px] bg-gradient-to-b from-[#d8dce3] via-[#b8bec9] to-[#949aa6] p-[1.5px] shadow-[0_14px_28px_-8px_rgba(5,25,45,0.3)]">
        <div className="rounded-[8.5px] bg-[#090a0d] p-1">
          <div className="aspect-[16/10] w-full rounded-[4px] bg-gradient-to-br from-[#F4F3EF] to-white p-1 flex flex-col justify-between">
            <div className="h-1 w-5 rounded bg-[#05192D]" />
            <div className="grid grid-cols-3 gap-0.5">
              <div className="col-span-2 h-3.5 rounded bg-[#05192D]/10" />
              <div className="h-3.5 rounded bg-[#0284C7]/25" />
            </div>
          </div>
        </div>
      </div>
      <div className="h-2 w-3.5 bg-gradient-to-r from-[#8d939e] via-[#e6e8ec] to-[#8d939e]" />
      <div className="h-1 w-9 rounded-full bg-[#989ea9]" />
    </div>
  );
}

export function ServicesView({
  initialSelectedId = null,
}: {
  initialSelectedId?: string | null;
}) {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-1 pb-4 sm:pt-2 sm:pb-6 sm:px-8 lg:px-12 lg:py-8 space-y-14 sm:space-y-20">
      {/* Interactive Editorial Sector Explorer right at the top */}
      <section>
        {/* Mobile-only compact top brand mark (scrolls naturally with the page) */}
        <div className="mb-3 flex justify-center lg:hidden">
          <Link href="/" aria-label="STONE COUPER Ana Sayfa" className="inline-block overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo/stone-couper-logo.png"
              alt="STONE COUPER"
              className="h-auto w-[104px] sm:w-[116px] -my-3 object-contain select-none"
            />
          </Link>
        </div>
        <SectorPackages initialSelectedId={initialSelectedId} />
      </section>

      {/* Classy Box-Free Editorial Custom Mobile, Web & Desktop Solutions */}
      <section className="border-t border-neutral-950/10 pt-14 pb-10 space-y-12">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-neutral-400" />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">
                  Özel Geliştirme
                </span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#05192D] sm:text-4xl">
                Bireysel mobil, web ve masaüstü yazılım çözümleri
              </h2>
            </div>
            <p className="max-w-md text-sm text-neutral-600">
              Hazır paketlerin ötesinde, tamamen markanıza ve iş akışınıza özel sıfırdan geliştirilen dijital ürünler.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-12">
          {CUSTOM_SOLUTIONS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between border-t border-neutral-950/12 pt-8 space-y-7">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
                      {item.eyebrow}
                    </span>
                    <MiniDeviceVisual type={item.visual} />
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#05192D]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>

                  <ul className="divide-y divide-neutral-950/8 border-y border-neutral-950/10">
                    {item.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-center gap-3 py-3 text-sm font-medium text-[#05192D]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link
                    href={`/proje-baslat/${item.briefType}`}
                    className="btn-sc-primary group inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2.5 px-6 text-sm"
                  >
                    Projeni Anlat / Teklif Al
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
