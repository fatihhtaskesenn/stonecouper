import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminDbClient, getAdminUser } from "@/lib/supabase/server";
import {
  recordAdminActivity,
  type ActivityActionType,
} from "@/lib/admin/activity-log";
import {
  localDelete,
  localInsert,
  localList,
  localUpdate,
} from "@/lib/admin/local-store";
import {
  contactMessagePatchSchema,
  productSchema,
  projectSchema,
  systemCredentialSchema,
} from "@/lib/validations/schemas";

const ALLOWED_TABLES = new Set([
  "products",
  "projects",
  "contact_messages",
  "system_credentials",
]);

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

function validatePayload(table: string, body: unknown, isPatch = false) {
  switch (table) {
    case "products":
      return productSchema.safeParse(body);
    case "projects":
      return projectSchema.safeParse(body);
    case "system_credentials":
      return systemCredentialSchema.safeParse(body);
    case "contact_messages":
      return isPatch
        ? contactMessagePatchSchema.safeParse(body)
        : { success: false as const, error: { flatten: () => ({ formErrors: ["İletişim talepleri yalnızca formdan eklenebilir."] }) } };
    default:
      return { success: false as const, error: { flatten: () => ({ formErrors: ["Geçersiz tablo."] }) } };
  }
}

function getActorMeta(auth: Awaited<ReturnType<typeof getAdminUser>>) {
  const actorRole: "owner" | "manager" = auth.isOwner ? "owner" : "manager";
  const actorName = auth.isOwner
    ? "Ana Yönetici"
    : auth.profile?.full_name || auth.user?.email || "Yönetici";
  return { actorName, actorRole };
}

function describeCrudEvent(
  table: string,
  method: "POST" | "PATCH" | "DELETE",
  record?: Record<string, unknown> | null
): { actionType: ActivityActionType; summary: string; targetLabel: string | null } {
  const str = (key: string) =>
    typeof record?.[key] === "string" ? (record[key] as string).trim() : "";

  if (table === "products") {
    const name = str("name") || str("slug") || "Meslek Grubu";
    const ext = str("external_url");
    const hasDemo = ext.startsWith("http://") || ext.startsWith("https://");
    return {
      actionType: "demo",
      summary:
        method === "PATCH"
          ? hasDemo
            ? `Demo linki ekledi / güncelledi (${ext})`
            : "Demo linkini kaldırdı"
          : method === "POST"
            ? "Yeni ürün ekledi"
            : "Ürün kaydını sildi",
      targetLabel: name,
    };
  }

  if (table === "projects") {
    const title = str("title") || "Proje";
    return {
      actionType: "project",
      summary:
        method === "POST"
          ? "Yeni referans proje yayınladı"
          : method === "PATCH"
            ? "Referans projeyi güncelledi"
            : "Referans projeyi sildi",
      targetLabel: title,
    };
  }

  if (table === "system_credentials") {
    const client = str("client_name");
    const svc = str("service_name");
    const label = [client, svc].filter(Boolean).join(" · ") || "Şifre Kaydı";
    return {
      actionType: "vault",
      summary:
        method === "POST"
          ? "Şifre kasasına yeni hesap ekledi"
          : method === "PATCH"
            ? "Şifre kasasındaki hesabı güncelledi"
            : "Şifre kasasından kayıt sildi",
      targetLabel: label,
    };
  }

  // contact_messages
  const name = str("full_name") || "Müşteri Talebi";
  let summary = "Gelen talebi güncelledi";
  if (method === "DELETE") summary = "Gelen talebi sildi";
  else if (record?.is_replied === true) summary = "Gelen talebi yanıtlandı olarak işaretledi";
  else if (record?.is_read === true) summary = "Gelen talebi okundu olarak işaretledi";
  return {
    actionType: "message",
    summary,
    targetLabel: name,
  };
}

function revalidatePublicCatalog(table: string) {
  if (table === "products" || table === "projects") {
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/services");
  }
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ table: string }> }
) {
  const { table } = await params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json(
      { error: "Geçersiz tablo." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const { isAuthorized } = await getAdminUser();
  if (!isAuthorized) {
    return NextResponse.json(
      { error: "Yetkisiz erişim." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const supabase = await getAdminDbClient();
  if (!supabase) {
    return NextResponse.json(
      { data: localList(table) },
      { headers: NO_STORE_HEADERS }
    );
  }

  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json({ data }, { headers: NO_STORE_HEADERS });
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ table: string }> }
) {
  const { table } = await params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json(
      { error: "Geçersiz tablo." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await getAdminUser();
  if (!auth.isAuthorized) {
    return NextResponse.json(
      { error: "Yetkisiz erişim." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const supabase = await getAdminDbClient();

  const body = await req.json();
  const parsed = validatePayload(table, body, false);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Doğrulama hatası.", details: parsed.error.flatten() },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const payload = { ...(parsed.data as Record<string, unknown>) };
  if (payload.status === "published" && !payload.published_at) {
    payload.published_at = new Date().toISOString();
  }

  const actor = getActorMeta(auth);

  if (!supabase) {
    const data = localInsert(table, payload);
    revalidatePublicCatalog(table);
    await recordAdminActivity({
      ...actor,
      ...describeCrudEvent(table, "POST", data),
    });
    return NextResponse.json(
      { data },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  }

  const { data, error } = await supabase
    .from(table)
    .insert(payload)
    .select()
    .single();
  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  revalidatePublicCatalog(table);
  await recordAdminActivity({
    ...actor,
    ...describeCrudEvent(table, "POST", data as Record<string, unknown>),
  });
  return NextResponse.json(
    { data },
    { status: 201, headers: NO_STORE_HEADERS }
  );
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ table: string }> }
) {
  const { table } = await params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json(
      { error: "Geçersiz tablo." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await getAdminUser();
  if (!auth.isAuthorized) {
    return NextResponse.json(
      { error: "Yetkisiz erişim." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const supabase = await getAdminDbClient();

  const body = (await req.json()) as Record<string, unknown>;
  const id = typeof body.id === "string" ? body.id.trim() : "";
  if (!id) {
    return NextResponse.json(
      { error: "Kayıt ID gereklidir." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const rest: Record<string, unknown> = { ...body };
  delete rest.id;
  delete rest.created_at;
  delete rest.updated_at;

  const parsed = validatePayload(table, rest, true);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Doğrulama hatası.", details: parsed.error.flatten() },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const updateData = { ...(parsed.data as Record<string, unknown>) };
  if (updateData.status === "published" && !updateData.published_at) {
    updateData.published_at = new Date().toISOString();
  }

  const actor = getActorMeta(auth);

  if (!supabase) {
    const data = localUpdate(table, id, updateData);
    if (!data) {
      return NextResponse.json(
        { error: "Kayıt bulunamadı." },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }
    revalidatePublicCatalog(table);
    await recordAdminActivity({
      ...actor,
      ...describeCrudEvent(table, "PATCH", data),
    });
    return NextResponse.json({ data }, { headers: NO_STORE_HEADERS });
  }

  const { data, error } = await supabase
    .from(table)
    .update(updateData)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  revalidatePublicCatalog(table);
  await recordAdminActivity({
    ...actor,
    ...describeCrudEvent(table, "PATCH", data as Record<string, unknown>),
  });
  return NextResponse.json({ data }, { headers: NO_STORE_HEADERS });
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ table: string }> }
) {
  const { table } = await params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json(
      { error: "Geçersiz tablo." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const auth = await getAdminUser();
  if (!auth.isAuthorized) {
    return NextResponse.json(
      { error: "Yetkisiz erişim." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const supabase = await getAdminDbClient();

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json(
      { error: "Kayıt ID gereklidir." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const actor = getActorMeta(auth);

  if (!supabase) {
    const existing = localList(table).find((r) => r.id === id) ?? null;
    localDelete(table, id);
    revalidatePublicCatalog(table);
    await recordAdminActivity({
      ...actor,
      ...describeCrudEvent(table, "DELETE", existing),
    });
    return NextResponse.json({ ok: true }, { headers: NO_STORE_HEADERS });
  }

  const { data: deleted, error } = await supabase
    .from(table)
    .delete()
    .eq("id", id)
    .select()
    .maybeSingle();
  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }

  revalidatePublicCatalog(table);
  await recordAdminActivity({
    ...actor,
    ...describeCrudEvent(table, "DELETE", deleted as Record<string, unknown> | null),
  });
  return NextResponse.json({ ok: true }, { headers: NO_STORE_HEADERS });
}
