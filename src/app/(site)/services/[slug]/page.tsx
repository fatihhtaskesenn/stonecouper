import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicesView } from "@/components/site/services-view";
import { JsonLd } from "@/components/seo/json-ld";
import { SECTOR_META_LIST, getSectorMetaById } from "@/lib/content/sectors";

const SITE_URL = "https://www.stonecouper.com";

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
    alternates: {
      canonical: `/services/${sector.id}`,
    },
    openGraph: {
      title: `${sector.sector} Yazılım Sistemi | Stone Couper`,
      description: sector.description,
      url: `/services/${sector.id}`,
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
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ana Sayfa",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Ürünler",
            item: `${SITE_URL}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: sector.sector,
            item: `${SITE_URL}/services/${sector.id}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: `${sector.sector} Yazılım Sistemi`,
        description: sector.description,
        url: `${SITE_URL}/services/${sector.id}`,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: "TR",
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <ServicesView initialSelectedId={sector.id} />
    </>
  );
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
