import { NextResponse } from "next/server";
import { z } from "zod";
import {
  localDelete,
  localInsert,
  localList,
  localUpdate,
} from "@/lib/admin/local-store";
import {
  hashManagerPassword,
  verifyManagerPassword,
} from "@/lib/admin/subadmin-auth";
import { recordAdminActivity } from "@/lib/admin/activity-log";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  getAdminDbClient,
  getAdminUser,
  invalidateManagerAuthCache,
} from "@/lib/supabase/server";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

const createManagerSchema = z.object({
  full_name: z.string().trim().min(2, "Ad Soyad en az 2 karakter olmalıdır.").max(120),
  password: z.string().trim().min(6, "Şifre en az 6 karakter olmalıdır.").max(128),
  role_note: z.string().trim().max(160).optional().nullable(),
});

const patchManagerSchema = z.object({
  id: z.string().trim().min(1),
  full_name: z.string().trim().min(2).max(120).optional(),
  role_note: z.string().trim().max(160).optional().nullable(),
  is_active: z.boolean().optional(),
  password: z.string().trim().min(6, "Yeni şifre en az 6 karakter olmalıdır.").max(128).optional(),
});

interface RawManagerRow {
  id: string;
  full_name: string;
  role_note?: string | null;
  password_hash: string;
  is_active: boolean;
  last_login_at?: string | null;
  created_at: string;
}

function sanitizeManager(row: RawManagerRow) {
  return {
    id: row.id,
    full_name: row.full_name,
    role_note: row.role_note ?? null,
    is_active: row.is_active !== false,
    last_login_at: row.last_login_at ?? null,
    created_at: row.created_at,
  };
}

async function requireOwner() {
  const { isOwner } = await getAdminUser();
  if (!isOwner) {
    return NextResponse.json(
      { error: "Bu işlem yalnızca ana yönetici (Supabase hesabı) tarafından yapılabilir." },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }
  return null;
}

export async function GET() {
  const denied = await requireOwner();
  if (denied) return denied;

  if (!isSupabaseConfigured()) {
    const rows = localList("admin_access_keys") as unknown as RawManagerRow[];
    return NextResponse.json(
      { data: rows.map(sanitizeManager) },
      { headers: NO_STORE_HEADERS }
    );
  }

  const db = await getAdminDbClient();
  if (!db) {
    return NextResponse.json(
      { error: "Veritabanı bağlantısı kurulamadı." },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  const { data, error } = await db
    .from("admin_access_keys")
    .select("id, full_name, role_note, is_active, last_login_at, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json({ data: data ?? [] }, { headers: NO_STORE_HEADERS });
}

export async function POST(req: Request) {
  const denied = await requireOwner();
  if (denied) return denied;

  const body = await req.json();
  const parsed = createManagerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Doğrulama hatası." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const { full_name, password, role_note } = parsed.data;
  const password_hash = hashManagerPassword(password);

  if (!isSupabaseConfigured()) {
    const existing = localList("admin_access_keys") as unknown as RawManagerRow[];
    if (existing.some((m) => verifyManagerPassword(password, m.password_hash))) {
      return NextResponse.json(
        { error: "Bu şifre başka bir yönetici tarafından kullanılıyor. Farklı bir şifre belirleyin." },
        { status: 409, headers: NO_STORE_HEADERS }
      );
    }

    const created = localInsert("admin_access_keys", {
      full_name,
      role_note: role_note || null,
      password_hash,
      is_active: true,
      last_login_at: null,
    }) as unknown as RawManagerRow;

    await recordAdminActivity({
      actorName: "Ana Yönetici",
      actorRole: "owner",
      actionType: "manager",
      summary: "Yeni yönetici hesabı oluşturdu",
      targetLabel: full_name,
    });

    return NextResponse.json(
      { data: sanitizeManager(created) },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  }

  const db = await getAdminDbClient();
  if (!db) {
    return NextResponse.json(
      { error: "Veritabanı bağlantısı kurulamadı." },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  // Ensure no duplicate password across existing managers
  const { data: existing } = await db
    .from("admin_access_keys")
    .select("id, password_hash")
    .returns<Array<{ id: string; password_hash: string }>>();

  if (
    (existing ?? []).some((m) => verifyManagerPassword(password, m.password_hash))
  ) {
    return NextResponse.json(
      { error: "Bu şifre başka bir yönetici tarafından kullanılıyor. Farklı bir şifre belirleyin." },
      { status: 409, headers: NO_STORE_HEADERS }
    );
  }

  const { data, error } = await db
    .from("admin_access_keys")
    .insert({
      full_name,
      role_note: role_note || null,
      password_hash,
      is_active: true,
    })
    .select("id, full_name, role_note, is_active, last_login_at, created_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  await recordAdminActivity({
    actorName: "Ana Yönetici",
    actorRole: "owner",
    actionType: "manager",
    summary: "Yeni yönetici hesabı oluşturdu",
    targetLabel: full_name,
  });

  return NextResponse.json(
    { data },
    { status: 201, headers: NO_STORE_HEADERS }
  );
}

export async function PATCH(req: Request) {
  const denied = await requireOwner();
  if (denied) return denied;

  const body = await req.json();
  const parsed = patchManagerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Doğrulama hatası." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const { id, full_name, role_note, is_active, password } = parsed.data;
  const updatePayload: Record<string, unknown> = {};
  if (full_name !== undefined) updatePayload.full_name = full_name;
  if (role_note !== undefined) updatePayload.role_note = role_note;
  if (is_active !== undefined) updatePayload.is_active = is_active;
  if (password) updatePayload.password_hash = hashManagerPassword(password);

  if (!isSupabaseConfigured()) {
    const updated = localUpdate(
      "admin_access_keys",
      id,
      updatePayload
    ) as unknown as RawManagerRow | null;
    if (!updated) {
      return NextResponse.json(
        { error: "Yönetici bulunamadı." },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }
    return NextResponse.json(
      { data: sanitizeManager(updated) },
      { headers: NO_STORE_HEADERS }
    );
  }

  const db = await getAdminDbClient();
  if (!db) {
    return NextResponse.json(
      { error: "Veritabanı bağlantısı kurulamadı." },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  if (password) {
    const { data: existing } = await db
      .from("admin_access_keys")
      .select("id, password_hash")
      .neq("id", id)
      .returns<Array<{ id: string; password_hash: string }>>();

    if (
      (existing ?? []).some((m) =>
        verifyManagerPassword(password, m.password_hash)
      )
    ) {
      return NextResponse.json(
        { error: "Bu şifre başka bir yönetici tarafından kullanılıyor." },
        { status: 409, headers: NO_STORE_HEADERS }
      );
    }
  }

  const { data, error } = await db
    .from("admin_access_keys")
    .update(updatePayload)
    .eq("id", id)
    .select("id, full_name, role_note, is_active, last_login_at, created_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  invalidateManagerAuthCache(id);

  const patchSummary = password
    ? "Yönetici şifresini değiştirdi"
    : is_active === false
      ? "Yönetici erişimini durdurdu"
      : is_active === true
        ? "Yönetici erişimini aktif etti"
        : "Yönetici bilgilerini güncelledi";

  await recordAdminActivity({
    actorName: "Ana Yönetici",
    actorRole: "owner",
    actionType: "manager",
    summary: patchSummary,
    targetLabel: (data as { full_name?: string })?.full_name || "Yönetici",
  });

  return NextResponse.json({ data }, { headers: NO_STORE_HEADERS });
}

export async function DELETE(req: Request) {
  const denied = await requireOwner();
  if (denied) return denied;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json(
      { error: "Yönetici ID gereklidir." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (!isSupabaseConfigured()) {
    localDelete("admin_access_keys", id);
    return NextResponse.json({ ok: true }, { headers: NO_STORE_HEADERS });
  }

  const db = await getAdminDbClient();
  if (!db) {
    return NextResponse.json(
      { error: "Veritabanı bağlantısı kurulamadı." },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  const { data: deleted, error } = await db
    .from("admin_access_keys")
    .delete()
    .eq("id", id)
    .select("full_name")
    .maybeSingle();
  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  invalidateManagerAuthCache(id);

  await recordAdminActivity({
    actorName: "Ana Yönetici",
    actorRole: "owner",
    actionType: "manager",
    summary: "Yönetici hesabını sildi",
    targetLabel: (deleted as { full_name?: string } | null)?.full_name || "Yönetici",
  });

  return NextResponse.json({ ok: true }, { headers: NO_STORE_HEADERS });
}
