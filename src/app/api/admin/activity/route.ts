import { NextResponse } from "next/server";
import { listAdminActivity } from "@/lib/admin/activity-log";
import { getAdminUser } from "@/lib/supabase/server";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

export async function GET() {
  const { isAuthorized } = await getAdminUser();
  if (!isAuthorized) {
    return NextResponse.json(
      { error: "Yetkisiz erişim." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const data = await listAdminActivity(200);
  return NextResponse.json({ data }, { headers: NO_STORE_HEADERS });
}
