import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, Layers, Shield } from "lucide-react";
import { getPageBySlug } from "@/lib/content/queries";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "STONE COUPER yazılım şirketinin yaklaşımı, vizyonu, misyonu, teknoloji anlayışı ve çalışma süreci.",
};

const PILLARS = [
  {
    icon: Cpu,
    title: "Mühendislik Disiplini",
    text: "Tip güvenliği, modüler kod mimarisi ve sürdürülebilir veri modelleriyle uzun ömürlü yazılımlar üretiyoruz.",
  },
  {
    icon: Layers,
    title: "Tasarım ve Kullanılabilirlik",
    text: "Karmaşık iş akışlarını sade, hızlı ve erişilebilir arayüzlere dönüştürüyoruz.",
  },
  {
    icon: Shield,
    title: "Varsayılan Güvenlik",
    text: "Kimlik doğrulama, yetkilendirme ve satır bazlı veri güvenliğini sonradan eklenen bir yama değil, temel mimari olarak ele alıyoruz.",
  },
  {
    icon: Compass,
    title: "Şeffaf İş Birliği",
    text: "Planlama aşamasından yayına kadar ölçülebilir çıktılarla ilerliyor, her aşamada net iletişim kuruyoruz.",
  },
];

export default async function AboutPage() {
  const aboutPage = await getPageBySlug("about");
  const content = aboutPage?.content ?? {};

  const vision =
    content.vision ||
    "Türkiye ve küresel ölçekte, mühendislik kalitesi ve tasarım estetiğiyle fark yaratan sürdürülebilir yazılım ürünleri üretmek.";
  const mission =
    content.mission ||
    "Karmaşık iş problemlerini sade, hızlı, güvenli ve uzun ömürlü dijital ürünlere dönüştürerek iş ortaklarımıza gerçek teknolojik değer sağlamak.";
  const approach =
    content.approach ||
    "Her projeyi yalnızca kod yazılan bir iş olarak değil; mimari, kullanıcı deneyimi, güvenlik ve performansın bir bütün olduğu bir ürün geliştirme süreci olarak ele alıyoruz.";

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0284C7]">
            Hakkımızda
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-[#05192D] sm:text-5xl">
            Teknolojiyi tasarlıyor, ölçeklenebilir ürünler inşa ediyoruz.
          </h1>
          <p className="text-lg text-neutral-700 leading-relaxed">{approach}</p>
        </div>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Reveal delay={0.05}>
          <div className="h-full rounded-3xl border border-neutral-950/10 bg-white p-8 sm:p-10">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              Vizyonumuz
            </span>
            <p className="mt-4 text-lg leading-relaxed text-[#05192D]">{vision}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="h-full rounded-3xl border border-neutral-950/10 bg-white p-8 sm:p-10">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              Misyonumuz
            </span>
            <p className="mt-4 text-lg leading-relaxed text-[#05192D]">{mission}</p>
          </div>
        </Reveal>
      </div>

      <div className="mt-16">
        <Reveal>
          <h2 className="text-2xl font-bold text-[#05192D] sm:text-3xl">
            Teknoloji ve Çalışma Anlayışımız
          </h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-neutral-950/10 bg-white p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7] border border-sky-600/15">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#05192D]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{pillar.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Reveal delay={0.1}>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#05192D] p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3 className="text-xl font-bold text-white">
              Projeniz için teknik değerlendirme ister misiniz?
            </h3>
            <p className="mt-1.5 text-sm text-slate-300">
              İhtiyaçlarınızı paylaşın, mimari ve yol haritasını birlikte konuşalım.
            </p>
          </div>
          <Link
            href="/contact"
            className="btn-sc-light group inline-flex h-11 shrink-0 items-center gap-2.5 px-6 text-sm"
          >
            İletişime Geç
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
