import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAdminUser } from "@/lib/supabase/server";
import { ManagersStudio } from "@/components/admin/managers-studio";

async function OwnerManagersGuard() {
  await connection();
  const { isOwner } = await getAdminUser();

  if (!isOwner) {
    redirect("/sc");
  }

  return <ManagersStudio />;
}

export default function AdminManagersPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-[#05192D]/8 bg-white py-12 text-center text-sm text-neutral-500">
          Yöneticiler yükleniyor...
        </div>
      }
    >
      <OwnerManagersGuard />
    </Suspense>
  );
}
