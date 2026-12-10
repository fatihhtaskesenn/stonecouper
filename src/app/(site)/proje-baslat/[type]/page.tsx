import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ProjectBriefForm,
  type ProjectBriefType,
} from "@/components/site/project-brief-form";

const VALID_TYPES: ProjectBriefType[] = ["mobil", "web", "masaustu"];

const PROJECT_BRIEF_META: Record<
  ProjectBriefType,
  { shortLabel: string; description: string }
> = {
  mobil: {
    shortLabel: "Mobil Uygulama",
    description:
      "iOS ve Android mobil uygulama projeniz için temel ihtiyaçları seçin; size özel kapsam ve anahtar teslim teklifimizi hazırlayalım.",
  },
  web: {
    shortLabel: "Web & İş Yazılımı",
    description:
      "Kurumsal tanıtım sitesi, e-ticaret mağazası veya özel iş yazılımı projeniz için ihtiyaçlarınızı paylaşın.",
  },
  masaustu: {
    shortLabel: "Masaüstü Yazılım",
    description:
      "Windows ve macOS için yüksek hızlı, çevrimdışı destekli ve donanım entegreli özel masaüstü yazılım projenizi anlatın.",
  },
};

function isValidBriefType(value: string): value is ProjectBriefType {
  return VALID_TYPES.includes(value as ProjectBriefType);
}

export function generateStaticParams() {
  return VALID_TYPES.map((type) => ({ type }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const { type } = await params;
  if (!isValidBriefType(type)) {
    return { title: "Proje Başlat" };
  }
  const meta = PROJECT_BRIEF_META[type];
  return {
    title: `${meta.shortLabel} — Proje Başlat`,
    description: meta.description,
    alternates: {
      canonical: `/proje-baslat/${type}`,
    },
    openGraph: {
      title: `${meta.shortLabel} — Proje Başlat | Stone Couper`,
      description: meta.description,
      url: `/proje-baslat/${type}`,
    },
  };
}

async function ProjectBriefLoader({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  if (!isValidBriefType(type)) {
    notFound();
  }
  return <ProjectBriefForm initialType={type} />;
}

export default function ProjectBriefPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <ProjectBriefLoader params={params} />
    </Suspense>
  );
}
