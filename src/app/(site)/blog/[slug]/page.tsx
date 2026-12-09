import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getBlogPostBySlug } from "@/lib/content/queries";
import { formatDate } from "@/lib/utils/cn";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Yazı Bulunamadı" };

  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-[#05192D] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Tüm Yazılara Dön
      </Link>

      <header className="mt-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
          <Badge variant="sky">{post.category}</Badge>
          <span>•</span>
          <span>{formatDate(post.published_at || post.created_at)}</span>
          <span>•</span>
          <span>{post.author_name}</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[#05192D] sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>
        <p className="text-lg text-neutral-700 leading-relaxed">{post.excerpt}</p>
      </header>

      {post.cover_image_url ? (
        <div className="mt-8 overflow-hidden rounded-2xl border border-neutral-950/10 bg-white">
          <img
            src={post.cover_image_url}
            alt={post.title}
            className="w-full max-h-[420px] object-cover"
          />
        </div>
      ) : null}

      <div className="mt-10 rounded-2xl border border-neutral-950/10 bg-white p-8 text-neutral-700 leading-relaxed whitespace-pre-line">
        {post.content}
      </div>

      {post.tags.length > 0 ? (
        <div className="mt-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="default">
              #{tag}
            </Badge>
          ))}
        </div>
      ) : null}
    </article>
  );
}
