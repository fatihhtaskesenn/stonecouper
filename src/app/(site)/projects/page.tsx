import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedProjects } from "@/lib/content/queries";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Projeler",
  description: "STONE COUPER mühendislik ekibi tarafından geliştirilen yazılım projeleri ve dijital çözümler.",
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0284C7]">
            Projeler
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-[#05192D] sm:text-5xl">
            Geliştirilen sistemler ve çalışmalar
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Web uygulamaları, mobil platformlar ve kurumsal otomasyon projelerimizden seçkiler.
          </p>
        </div>
      </Reveal>

      {projects.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-neutral-950/15 bg-white/80 p-12 text-center">
          <p className="text-base font-semibold text-[#05192D]">
            Henüz yayınlanmış proje bulunmuyor.
          </p>
          <p className="mt-2 text-sm text-neutral-600">
            Admin panelinden proje eklendiğinde ve yayınlandığında burada listelenecektir.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-950/10 bg-white transition-all hover:border-[#0284C7]/45 hover:shadow-[0_16px_40px_rgba(5,25,45,0.06)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-neutral-950/8 bg-[#ECEAE4] flex items-center justify-center">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="font-mono text-xs text-neutral-500">{project.category}</span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-xs font-semibold text-[#0284C7]">{project.category}</span>
                    <h2 className="mt-2 text-xl font-bold text-[#05192D] group-hover:text-[#0284C7] transition-colors">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm text-neutral-600 line-clamp-2">
                      {project.short_description}
                    </p>
                  </div>
                  <div className="mt-5 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="default">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center text-xs font-semibold text-[#0284C7]">
                      Projeyi İncele <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
