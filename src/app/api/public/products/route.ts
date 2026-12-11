import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { localList } from "@/lib/admin/local-store";

export async function GET() {
  const supabase = await createClient();

  if (!supabase) {
    const published = localList("products").filter(
      (item) => item.status === "published"
    );
    return NextResponse.json({ data: published });
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ data: [] });
  }

  return NextResponse.json({ data: data ?? [] });
}
