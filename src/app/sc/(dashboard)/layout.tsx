import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAdminUser } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/admin-shell";
import Link from "next/link";

async function AdminGuard({ children }: { children: React.ReactNode }) {
  await connection();
  const { user, profile, isAuthorized, isOwner } = await getAdminUser();

  if (!user) {
    redirect("/sc/login");
  }

  if (!isAuthorized) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F3EF] px-4 text-center">
        <div className="max-w-md space-y-4 rounded-2xl border border-red-200 bg-white p-8 shadow-sm">
          <h1 className="text-xl font-bold text-[#05192D]">Yetkisiz Erişim</h1>
          <p className="text-sm text-neutral-700">
            Hesabınız (<span className="font-mono">{profile?.email || user.email}</span>) yönetici yetkisine sahip değil.
          </p>
          <p className="text-xs text-neutral-500">
            Supabase <code className="font-mono">profiles</code> tablosunda rolünüzün{" "}
            <code className="font-mono">admin</code> olarak tanımlı olduğundan emin olun.
          </p>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#05192D] px-5 text-sm font-semibold text-white hover:bg-[#0b2a4a]"
          >
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

  const actorName = isOwner
    ? "Ana Yönetici"
    : profile?.full_name || user.email || "Yönetici";

  return (
    <AdminShell
      userEmail={profile?.email || user.email || "Admin"}
      actorName={actorName}
      isOwner={isOwner}
    >
      {children}
    </AdminShell>
  );
}

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F3EF]" />}>
      <AdminGuard>{children}</AdminGuard>
    </Suspense>
  );
}
