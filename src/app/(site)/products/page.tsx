import type { Metadata } from "next";
import { getPublishedProducts } from "@/lib/content/queries";
import { Reveal } from "@/components/motion/reveal";
import { ProductsFilter } from "@/components/site/products-filter";

export const metadata: Metadata = {
  title: "Projeler",
  description: "STONE COUPER tarafından geliştirilen projeler ve bu projeleri kullanan kurumlar.",
};

export default async function ProductsPage() {
  const products = await getPublishedProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0284C7]">
            Yaptığımız Projeler
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-[#05192D] sm:text-5xl">
            Projeler
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Halihazırda geliştirdiğimiz projeler, canlı ekran önizlemeleri ve bu sistemleri kullanan kurumlar.
          </p>
        </div>
      </Reveal>

      <ProductsFilter products={products} />
    </div>
  );
}
