import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedBlogPosts } from "@/lib/content/queries";
import { formatDate } from "@/lib/utils/cn";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Blog",
  description: "STONE COUPER mühendislik ekibinden yazılım mimarisi, ürün geliştirme ve teknoloji yazıları.",
};

export default async function BlogPage() {
  const posts = await getPublishedBlogPosts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Reveal>
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0284C7]">
            Blog &amp; İçgörüler
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-[#05192D] sm:text-5xl">
            Mühendislik ve teknoloji yazıları
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Yazılım mimarisi, web &amp; mobil geliştirme ve dijital ürün tasarımı üzerine notlarımız.
          </p>
        </div>
      </Reveal>

      {posts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-neutral-950/15 bg-white/80 p-12 text-center">
          <p className="text-base font-semibold text-[#05192D]">
            Henüz yayınlanmış blog yazısı bulunmuyor.
          </p>
          <p className="mt-2 text-sm text-neutral-600">
            Admin panelinden yeni yazılar oluşturup yayınladığınızda burada görüntülenecektir.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 0.05}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-950/10 bg-white transition-all hover:border-[#0284C7]/45 hover:shadow-[0_16px_40px_rgba(5,25,45,0.06)]"
              >
                {post.cover_image_url ? (
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-neutral-950/8">
                    <img
                      src={post.cover_image_url}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                      <Badge variant="sky">{post.category}</Badge>
                      <span>{formatDate(post.published_at || post.created_at)}</span>
                    </div>
                    <h2 className="mt-4 text-xl font-bold text-[#05192D] group-hover:text-[#0284C7] transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-neutral-600 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center text-xs font-semibold text-[#0284C7]">
                    Yazıyı Oku <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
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
