import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProjectBySlug } from "@/lib/content/queries";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Proje Bulunamadı" };

  return {
    title: project.seo_title || project.title,
    description: project.seo_description || project.short_description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-[#05192D] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Tüm Projelere Dön
      </Link>

      <div className="mt-8 space-y-6">
        <Badge variant="sky">{project.category}</Badge>
        <h1 className="text-4xl font-bold tracking-tight text-[#05192D] sm:text-5xl">
          {project.title}
        </h1>
        <p className="text-lg text-neutral-700 leading-relaxed">
          {project.short_description}
        </p>

        {project.image_url ? (
          <div className="overflow-hidden rounded-2xl border border-neutral-950/10 bg-white">
            <img
              src={project.image_url}
              alt={project.title}
              className="w-full max-h-[480px] object-cover"
            />
          </div>
        ) : null}

        {project.content ? (
          <div className="rounded-2xl border border-neutral-950/10 bg-white p-8 text-neutral-700 leading-relaxed whitespace-pre-line">
            {project.content}
          </div>
        ) : null}

        {project.technologies.length > 0 ? (
          <div className="rounded-2xl border border-neutral-950/10 bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
              Kullanılan Teknolojiler
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="default">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        ) : null}

        {project.project_url ? (
          <div className="pt-2">
            <a
              href={project.project_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#05192D] px-6 text-sm font-semibold text-white hover:bg-[#0b2a4a]"
            >
              Canlı Projeyi Görüntüle
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
