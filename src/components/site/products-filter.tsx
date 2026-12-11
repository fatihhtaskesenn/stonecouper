"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ComputerScreen, DeviceShowcase } from "@/components/site/computer-screen";
import { cn } from "@/lib/utils/cn";
import type { Product, Project } from "@/types/database";

function extractPhoneImg(content?: string | null): string | undefined {
  if (!content) return undefined;
  const match = content.match(/^PHONE_IMAGE:\s*(.+)$/m);
  return match?.[1]?.trim() || undefined;
}

const DEFAULT_SHOWCASE_PROJECTS: Array<{
  id: string;
  title: string;
  category: string;
  project_url: string;
  short_description: string;
  image_url: string;
  phone_image_url: string;
  technologies: string[];
}> = [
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

const STATUS_MAP: Record<
  Product["product_status"],
  { label: string; variant: "emerald" | "sky" | "amber" }
> = {
  live: { label: "Yayında", variant: "emerald" },
  developing: { label: "Geliştirme Aşamasında", variant: "sky" },
  coming_soon: { label: "Yakında", variant: "amber" },
};

export function ProductsFilter({ products }: { products: Product[] }) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("Tümü");
  const [selectedStatus, setSelectedStatus] = React.useState<string>("all");
  const [liveProjects, setLiveProjects] = React.useState(DEFAULT_SHOWCASE_PROJECTS);

  React.useEffect(() => {
    if (products.length > 0) return;
    let active = true;
    fetch("/api/public/projects")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const list = json?.data as Project[] | undefined;
        if (!active || !Array.isArray(list) || list.length === 0) return;
        setLiveProjects(
          list.map((p) => ({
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
          }))
        );
      })
      .catch(() => {
        // Keep default showcase projects on error
      });
    return () => {
      active = false;
    };
  }, [products.length]);

  const categories = React.useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ["Tümü", ...unique];
  }, [products]);

  const filtered = React.useMemo(() => {
    return products.filter((p) => {
      const catMatch = selectedCategory === "Tümü" || p.category === selectedCategory;
      const statusMatch = selectedStatus === "all" || p.product_status === selectedStatus;
      return catMatch && statusMatch;
    });
  }, [products, selectedCategory, selectedStatus]);

  if (products.length === 0) {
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
                  {project.technologies.slice(0, 4).map((label) => (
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

  return (
    <div className="mt-10 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                selectedCategory === cat
                  ? "bg-[#05192D] text-white font-semibold"
                  : "border border-neutral-950/10 bg-white text-neutral-700 hover:border-neutral-950/25"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          aria-label="Ürün durumu filtresi"
          className="h-9 rounded-full border border-neutral-950/15 bg-white px-4 text-xs text-[#05192D] focus:border-[#0284C7] focus:outline-none"
        >
          <option value="all">Tüm Durumlar</option>
          <option value="live">Yayında</option>
          <option value="developing">Geliştirme Aşamasında</option>
          <option value="coming_soon">Yakında</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-neutral-950/10 bg-white p-10 text-center text-sm text-neutral-600">
          Seçilen filtrelere uygun ürün bulunamadı.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const meta = STATUS_MAP[product.product_status];
            return (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-950/10 bg-white transition-all hover:border-[#0284C7]/45 hover:shadow-[0_16px_40px_rgba(5,25,45,0.06)]"
              >
                <div className="border-b border-neutral-950/8 bg-[#ECEAE4]/60 p-5 pb-4">
                  <ComputerScreen
                    imageUrl={product.image_url}
                    title={product.name}
                    subtitle={product.category}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-neutral-500">{product.category}</span>
                      <Badge variant={meta.variant}>{meta.label}</Badge>
                    </div>
                    <h2 className="mt-3 text-xl font-bold text-[#05192D] group-hover:text-[#0284C7] transition-colors">
                      {product.name}
                    </h2>
                    <p className="mt-2 text-sm text-neutral-600 line-clamp-2">
                      {product.short_description}
                    </p>
                    {product.used_by && product.used_by.length > 0 ? (
                      <div className="mt-4 pt-3 border-t border-neutral-950/8">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                          Kullananlar
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {product.used_by.map((client) => (
                            <Badge key={client} variant="default">
                              {client}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                  <div className="mt-6 flex items-center text-xs font-semibold text-[#0284C7]">
                    Detayları Gör <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
