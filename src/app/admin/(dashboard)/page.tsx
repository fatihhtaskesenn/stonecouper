import Link from "next/link";
import { Box, FolderKanban, Mail, FileCheck2, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils/cn";
import { Badge } from "@/components/ui/badge";
import type { ContactMessage } from "@/types/database";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  if (!supabase) {
    return (
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 text-sm text-amber-200">
        Veritabanı bağlantısı yapılandırılmamış.
      </div>
    );
  }

  const [
    productsRes,
    projectsRes,
    messagesRes,
    publishedProductsRes,
    publishedProjectsRes,
    publishedPostsRes,
    recentMessagesRes,
  ] = await Promise.all([
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("projects").select("id", { count: "exact", head: true }),
    supabase.from("contact_messages").select("id", { count: "exact", head: true }),
    supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),
    supabase
      .from("blog_posts")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),
    supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5)
      .returns<ContactMessage[]>(),
  ]);

  const totalProducts = productsRes.count ?? 0;
  const totalProjects = projectsRes.count ?? 0;
  const totalMessages = messagesRes.count ?? 0;
  const publishedTotal =
    (publishedProductsRes.count ?? 0) +
    (publishedProjectsRes.count ?? 0) +
    (publishedPostsRes.count ?? 0);
  const recentMessages = recentMessagesRes.data ?? [];

  const stats = [
    { label: "Toplam Ürün", value: totalProducts, icon: Box, href: "/admin/products" },
    { label: "Toplam Proje", value: totalProjects, icon: FolderKanban, href: "/admin/projects" },
    { label: "İletişim Talepleri", value: totalMessages, icon: Mail, href: "/admin/messages" },
    { label: "Yayındaki İçerikler", value: publishedTotal, icon: FileCheck2, href: "/admin/pages" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#05192D]">Dashboard</h1>
        <p className="mt-1 text-sm text-neutral-600">
          STONE COUPER içerik ve talep durum özeti.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-2xl border border-neutral-950/10 bg-white p-5 transition-colors hover:border-[#0284C7]/45"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-500">{stat.label}</span>
                <Icon className="h-4 w-4 text-[#0284C7]" />
              </div>
              <p className="mt-3 text-3xl font-bold text-[#05192D]">{stat.value}</p>
            </Link>
          );
        })}
      </div>

      <div className="rounded-2xl border border-neutral-950/10 bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#05192D]">Son İletişim Mesajları</h2>
          <Link
            href="/admin/messages"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:text-[#05192D]"
          >
            Tümünü Gör <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <p className="mt-6 text-sm text-neutral-500">
            Henüz gelen iletişim talebi bulunmuyor.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-neutral-950/8">
            {recentMessages.map((msg) => (
              <div
                key={msg.id}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-[#05192D]">{msg.full_name}</p>
                    {!msg.is_read ? <Badge variant="sky">Yeni</Badge> : null}
                  </div>
                  <p className="text-xs text-neutral-500">
                    {msg.email} • {msg.service_interest}
                  </p>
                </div>
                <span className="text-xs text-neutral-400">{formatDate(msg.created_at)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
