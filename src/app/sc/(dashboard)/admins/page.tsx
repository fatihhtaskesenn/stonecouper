import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAdminUser } from "@/lib/supabase/server";
import { ManagersStudio } from "@/components/admin/managers-studio";

export default async function AdminManagersPage() {
  await connection();
  const { isOwner } = await getAdminUser();

  if (!isOwner) {
    redirect("/sc");
  }

  return <ManagersStudio />;
}
