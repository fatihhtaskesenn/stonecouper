import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getProductBySlug } from "@/lib/content/queries";
import { Badge } from "@/components/ui/badge";
import { DeviceShowcase } from "@/components/site/computer-screen";

const STATUS_MAP = {
  live: { label: "Yayında", variant: "emerald" as const },
  developing: { label: "Geliştirme Aşamasında", variant: "sky" as const },
  coming_soon: { label: "Yakında", variant: "amber" as const },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Ürün Bulunamadı" };

  return {
    title: product.seo_title || product.name,
    description: product.seo_description || product.short_description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const meta = STATUS_MAP[product.product_status];

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-[#05192D] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Tüm Ürünlere Dön
      </Link>

      <div className="mt-8 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="default">{product.category}</Badge>
          <Badge variant={meta.variant}>{meta.label}</Badge>
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-[#05192D] sm:text-5xl">
          {product.name}
        </h1>
        <p className="text-lg text-neutral-700 leading-relaxed">
          {product.short_description}
        </p>

        <div className="py-4">
          <DeviceShowcase
            imageUrl={product.image_url}
            title={product.name}
            subtitle={product.category}
          />
        </div>

        {product.content ? (
          <div className="rounded-2xl border border-neutral-950/10 bg-white p-8 text-neutral-700 leading-relaxed whitespace-pre-line">
            {product.content}
          </div>
        ) : null}

        {product.features.length > 0 ? (
          <div className="rounded-2xl border border-neutral-950/10 bg-white p-8">
            <h2 className="text-lg font-bold text-[#05192D]">Öne Çıkan Özellikler</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {product.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-neutral-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {product.used_by && product.used_by.length > 0 ? (
          <div className="rounded-2xl border border-neutral-950/10 bg-white p-8">
            <h2 className="text-lg font-bold text-[#05192D]">Bu Ürünü Kullananlar</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.used_by.map((client) => (
                <Badge key={client} variant="sky">
                  {client}
                </Badge>
              ))}
            </div>
          </div>
        ) : null}

        {product.tech_stack.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            {product.tech_stack.map((tech) => (
              <Badge key={tech} variant="default">
                {tech}
              </Badge>
            ))}
          </div>
        ) : null}

        <div className="flex flex-wrap gap-4 pt-4">
          {product.external_url ? (
            <a
              href={product.external_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#05192D] px-6 text-sm font-semibold text-white hover:bg-[#0b2a4a]"
            >
              Ürünü Ziyaret Et
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : null}
          <Link
            href={`/contact?service=${encodeURIComponent(product.name)}`}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-neutral-950/15 bg-white px-6 text-sm font-semibold text-[#05192D] hover:border-neutral-950/30"
          >
            Demo veya Bilgi Talep Et
          </Link>
        </div>
      </div>
    </div>
  );
}
