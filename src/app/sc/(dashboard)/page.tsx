import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowUpRight,
  Box,
  FolderKanban,
  Mail,
  MailOpen,
  Phone,
  Tag,
} from "lucide-react";
import { getAdminDbClient, getAdminUser } from "@/lib/supabase/server";
import { localList } from "@/lib/admin/local-store";
import { formatDate } from "@/lib/utils/cn";
import type { ContactMessage } from "@/types/database";

async function AdminDashboardContent() {
  await connection();
  const [auth, supabase] = await Promise.all([
    getAdminUser(),
    getAdminDbClient(),
  ]);
  const welcomeName =
    !auth.isOwner && auth.profile?.full_name ? auth.profile.full_name : null;

  let totalProducts = 0;
  let totalProjects = 0;
  let totalMessages = 0;
  let unreadMessages = 0;
  let recentMessages: ContactMessage[] = [];

  if (!supabase) {
    const localProducts = localList("products");
    const localProjects = localList("projects");
    const localMessages = localList("contact_messages") as unknown as ContactMessage[];

    totalProducts = localProducts.length;
    totalProjects = localProjects.length;
    totalMessages = localMessages.length;
    unreadMessages = localMessages.filter((m) => !m.is_read).length;
    recentMessages = localMessages.slice(0, 6);
  } else {
    const [
      productsRes,
      projectsRes,
      messagesRes,
      unreadRes,
      recentMessagesRes,
    ] = await Promise.all([
      supabase.from("products").select("id", { count: "exact", head: true }),
      supabase.from("projects").select("id", { count: "exact", head: true }),
      supabase.from("contact_messages").select("id", { count: "exact", head: true }),
      supabase
        .from("contact_messages")
        .select("id", { count: "exact", head: true })
        .eq("is_read", false),
      supabase
        .from("contact_messages")
        .select("id, full_name, phone, service_interest, message, is_read, created_at")
        .order("created_at", { ascending: false })
        .limit(6)
        .returns<ContactMessage[]>(),
    ]);

    totalProducts = productsRes.count ?? 0;
    totalProjects = projectsRes.count ?? 0;
    totalMessages = messagesRes.count ?? 0;
    unreadMessages = unreadRes.count ?? 0;
    recentMessages = recentMessagesRes.data ?? [];
  }

  const stats = [
    {
      label: "Okunmamış Talep",
      value: unreadMessages,
      icon: MailOpen,
      href: "/sc/messages",
      accent: "from-[#0284C7] to-[#38BDF8]",
      iconClass: "bg-sky-50 text-[#0284C7] border-sky-200/80",
    },
    {
      label: "Toplam Mesaj",
      value: totalMessages,
      icon: Mail,
      href: "/sc/messages",
      accent: "from-[#143528] to-[#2B6E52]",
      iconClass: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    },
    {
      label: "Ürünler",
      value: totalProducts,
      icon: Box,
      href: "/sc/products",
      accent: "from-[#05192D] to-[#1D3B58]",
      iconClass: "bg-slate-100 text-[#05192D] border-slate-200",
    },
    {
      label: "Projeler",
      value: totalProjects,
      icon: FolderKanban,
      href: "/sc/projects",
      accent: "from-[#B48222] to-[#DEC17A]",
      iconClass: "bg-amber-50 text-[#8A6218] border-amber-200/80",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Executive Deep Forest-Green Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[#2B5B47]/70 bg-[linear-gradient(135deg,#143528_0%,#0E281E_55%,#091D15_100%)] p-6 sm:p-7 text-white shadow-[0_18px_40px_-18px_rgba(8,28,20,0.5)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[4px] rounded-[13px] border border-[#DEC17A]/18"
        />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#DEC17A]">
              STONE COUPER · Kontrol Merkezi
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#F7F4EC]">
              {welcomeName ? `Hoş geldin, ${welcomeName}` : "Hoş geldiniz"}
            </h1>
            <p className="text-sm text-[#CBE0D6]">
              {unreadMessages > 0
                ? `Şu an yanıt bekleyen ${unreadMessages} okunmamış talebiniz bulunuyor.`
                : "Tüm gelen talepler güncel durumda; yeni başvurular anında buraya düşer."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/sc/messages"
              className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#DEC17A]/45 bg-[#DEC17A] px-4 text-xs font-bold text-[#0E281E] shadow-sm hover:bg-[#ebd394] transition-colors"
            >
              Talepleri İncele
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/sc/vault"
              className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-white/15 bg-white/8 px-4 text-xs font-semibold text-white hover:bg-white/15 transition-colors"
            >
              Sistem Şifreleri
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Minimal High-Craft KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group relative overflow-hidden rounded-2xl border border-[#05192D]/8 bg-white p-5 shadow-[0_8px_24px_-16px_rgba(5,25,45,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0284C7]/35 hover:shadow-[0_14px_30px_-14px_rgba(5,25,45,0.22)]"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${stat.accent}`}
              />
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-neutral-500">
                  {stat.label}
                </span>
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${stat.iconClass}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-[#05192D]">
                {stat.value}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Recent Requests Feed */}
      <div className="rounded-2xl border border-[#05192D]/8 bg-white p-5 sm:p-6 shadow-[0_10px_30px_-18px_rgba(5,25,45,0.14)]">
        <div className="flex items-center justify-between gap-4 border-b border-neutral-950/8 pb-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#05192D]">
              Son Gelen Talepler
            </h2>
            <p className="text-xs text-neutral-500">
              İletişim ve Proje Başlat sayfalarından gelen son başvurular.
            </p>
          </div>
          <Link
            href="/sc/messages"
            className="inline-flex items-center gap-1 rounded-lg border border-[#05192D]/10 px-3 py-1.5 text-xs font-semibold text-[#05192D] hover:border-[#0284C7]/40 hover:text-[#0284C7] transition-colors"
          >
            Tümünü Gör
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <p className="text-sm font-medium text-[#05192D]">
              Henüz gelen talep bulunmuyor
            </p>
            <p className="text-xs text-neutral-500">
              Sitedeki iletişim veya proje başlat formları doldurulduğunda anında burada listelenir.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-neutral-950/6">
            {recentMessages.map((msg) => (
              <Link
                key={msg.id}
                href="/sc/messages"
                className="group flex flex-col gap-2.5 py-4 sm:flex-row sm:items-center sm:justify-between hover:bg-[#F8F7F3] -mx-3 px-3 rounded-xl transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!msg.is_read ? (
                      <span className="h-2 w-2 rounded-full bg-[#0284C7] shrink-0" />
                    ) : null}
                    <p className="text-sm font-bold text-[#05192D] group-hover:text-[#0284C7] transition-colors">
                      {msg.full_name}
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#0284C7]/20 bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-[#0369A1]">
                      <Tag className="h-2.5 w-2.5" />
                      {msg.service_interest}
                    </span>
                  </div>
                  <p className="truncate text-xs text-neutral-500">
                    {msg.message}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 text-xs text-neutral-500">
                  {msg.phone ? (
                    <span className="inline-flex items-center gap-1 font-mono font-medium text-[#05192D]">
                      <Phone className="h-3 w-3 text-[#0284C7]" />
                      {msg.phone}
                    </span>
                  ) : null}
                  <span>{formatDate(msg.created_at)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <div className="h-36 rounded-2xl bg-[#0E281E]/10 animate-pulse" />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="h-28 rounded-2xl bg-white border border-[#05192D]/8 animate-pulse" />
            <div className="h-28 rounded-2xl bg-white border border-[#05192D]/8 animate-pulse" />
            <div className="h-28 rounded-2xl bg-white border border-[#05192D]/8 animate-pulse" />
            <div className="h-28 rounded-2xl bg-white border border-[#05192D]/8 animate-pulse" />
          </div>
        </div>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}
