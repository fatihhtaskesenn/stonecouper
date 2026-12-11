"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { DeviceShowcase } from "@/components/site/computer-screen";
import type { Project } from "@/types/database";

function extractPhoneImg(content?: string | null): string | undefined {
  if (!content) return undefined;
  const match = content.match(/^PHONE_IMAGE:\s*(.+)$/m);
  return match?.[1]?.trim() || undefined;
}

interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  project_url: string;
  short_description: string;
  image_url: string;
  phone_image_url: string;
  technologies: string[];
}

const DEFAULT_SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "project-arda-ressmi",
    title: "Arda Ressmi Erkek Kuaförü",
    category: "Kuaför Ürünü",
    project_url: "https://www.ardaressmi.com",
    short_description:
      "Markaya özel kurumsal vitrin tasarımı, online randevu sistemi, günlük/aylık ciro takibi ve kişiye özel yönetim paneliyle uçtan uca geliştirilen web ve mobil uyumlu dijital platform.",
    image_url: "/images/showcase/aspc.webp",
    phone_image_url: "/images/showcase/astel.webp",
    technologies: [
      "Kurumsal Vitrin",
      "Randevu Sistemi",
      "Ciro Takibi",
      "Özel Yönetim Paneli",
    ],
  },
  {
    id: "project-mustafa-kemal",
    title: "Mustafa Kemal Hair Studio",
    category: "Kuaför Ürünü",
    project_url: "https://www.mustafakemalhairstudio.com",
    short_description:
      "Marka kimliğini öne çıkaran modern tanıtım vitrininin arkasında; işletmenin tüm operasyonunu tek merkezden yöneten kapsamlı randevu sistemi, detaylı ciro takibi ve müşteri yönetimi altyapısı yer alıyor.",
    image_url: "/images/showcase/mkpc.webp",
    phone_image_url: "/images/showcase/mktel.webp",
    technologies: [
      "Kurumsal Kimlik",
      "Randevu Sistemi",
      "Ciro Takibi",
      "Müşteri Yönetimi",
    ],
  },
];

function mapDbProjects(list: Project[]): ShowcaseProject[] {
  return list.map((p) => ({
    id: p.id,
    title: p.title,
    category: p.category || "Özel Proje",
    project_url: p.project_url || "",
    short_description: p.short_description,
    image_url: p.image_url || "/images/showcase/aspc.webp",
    phone_image_url:
      extractPhoneImg(p.content) || "/images/showcase/astel.webp",
    technologies:
      p.technologies && p.technologies.length > 0
        ? p.technologies
        : ["Kurumsal Vitrin", "Özel Yönetim Paneli"],
  }));
}

export function ProductsFilter({
  initialProjects = [],
}: {
  initialProjects?: Project[];
}) {
  const [liveProjects, setLiveProjects] = React.useState<ShowcaseProject[]>(() =>
    initialProjects.length > 0
      ? mapDbProjects(initialProjects)
      : DEFAULT_SHOWCASE_PROJECTS
  );

  React.useEffect(() => {
    let active = true;
    fetch("/api/public/projects", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const list = json?.data as Project[] | undefined;
        if (!active || !Array.isArray(list) || list.length === 0) return;
        setLiveProjects(mapDbProjects(list));
      })
      .catch(() => {
        // Keep initial projects on error
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mt-8 sm:mt-12 space-y-6 sm:space-y-8">
      {liveProjects.map((project) => {
        const cleanHost = project.project_url.replace(/^https?:\/\//, "");
        return (
          <div
            key={project.id}
            className="grid grid-cols-1 items-center gap-7 sm:gap-10 rounded-2xl sm:rounded-3xl border border-neutral-950/10 bg-white/90 p-5 sm:p-10 lg:p-12 lg:grid-cols-12 shadow-[0_12px_40px_rgba(5,25,45,0.04)]"
          >
            <div className="lg:col-span-7">
              <DeviceShowcase
                imageUrl={project.image_url}
                phoneImageUrl={project.phone_image_url}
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
                <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#05192D] leading-snug">
                  {project.title}
                </h2>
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
                {project.technologies.slice(0, 6).map((label) => (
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
  );
}
