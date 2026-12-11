import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedProjects } from "@/lib/content/queries";
import { Reveal } from "@/components/motion/reveal";
import { ProductsFilter } from "@/components/site/products-filter";

export const metadata: Metadata = {
  title: "Yaptığımız İşler ve Projeler",
  description:
    "Stone Couper tarafından geliştirilen işletmelere özel web, randevu, ciro takibi ve yönetim sistemi projeleri.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Yaptığımız İşler ve Projeler | Stone Couper",
    description:
      "Stone Couper tarafından geliştirilen işletmelere özel web, randevu, ciro takibi ve yönetim sistemi projeleri.",
    url: "/products",
  },
};

export default async function ProductsPage() {
  const projects = await getPublishedProjects();

  return (
    <div className="mx-auto max-w-7xl px-4 pt-1 pb-16 sm:px-6 lg:px-8 lg:py-24">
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

      <Reveal>
        <div className="max-w-3xl space-y-3">
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[#05192D] sm:text-5xl">
            Yaptığımız İşler
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Halihazırda geliştirdiğimiz projeler, canlı ekran önizlemeleri ve bu sistemleri kullanan kurumlar.
          </p>
        </div>
      </Reveal>

      <ProductsFilter initialProjects={projects} />
    </div>
  );
}
