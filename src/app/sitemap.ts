import type { MetadataRoute } from "next";
import { SECTOR_META_LIST } from "@/lib/content/sectors";

const DEFAULT_SITE_URL = "https://www.stonecouper.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL
  ).replace(/\/$/, "");

  const staticRoutes: Array<{
    path: string;
    changeFrequency: "weekly" | "monthly";
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1 },
    { path: "/services", changeFrequency: "weekly", priority: 0.95 },
    { path: "/products", changeFrequency: "weekly", priority: 0.9 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.85 },
    { path: "/proje-baslat/web", changeFrequency: "monthly", priority: 0.85 },
    { path: "/proje-baslat/mobil", changeFrequency: "monthly", priority: 0.85 },
    { path: "/proje-baslat/masaustu", changeFrequency: "monthly", priority: 0.85 },
    { path: "/kvkk", changeFrequency: "monthly", priority: 0.4 },
    { path: "/cerez-politikasi", changeFrequency: "monthly", priority: 0.4 },
    { path: "/privacy", changeFrequency: "monthly", priority: 0.4 },
    { path: "/terms", changeFrequency: "monthly", priority: 0.4 },
  ];

  const sectorRoutes: MetadataRoute.Sitemap = SECTOR_META_LIST.map((sector) => ({
    url: `${baseUrl}/services/${sector.id}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...sectorRoutes,
  ];
}
