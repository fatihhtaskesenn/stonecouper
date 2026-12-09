import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicesView } from "@/components/site/services-view";
import { SECTOR_META_LIST, getSectorMetaById } from "@/lib/content/sectors";

export function generateStaticParams() {
  return SECTOR_META_LIST.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSectorMetaById(slug);
  if (!sector) {
    return { title: "Ürünler" };
  }
  return {
    title: `${sector.sector} Yazılım Sistemi`,
    description: sector.description,
    openGraph: {
      title: `${sector.sector} Yazılım Sistemi | STONE COUPER`,
      description: sector.description,
    },
  };
}

async function SectorServiceLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = getSectorMetaById(slug);
  if (!sector) {
    notFound();
  }
  return <ServicesView initialSelectedId={sector.id} />;
}

export default function SectorServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ServicesView />}>
      <SectorServiceLoader params={params} />
    </Suspense>
  );
}
