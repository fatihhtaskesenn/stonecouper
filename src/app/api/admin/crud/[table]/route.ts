import { NextResponse } from "next/server";
import { createClient, getAdminUser } from "@/lib/supabase/server";
import {
  localDelete,
  localInsert,
  localList,
  localUpdate,
} from "@/lib/admin/local-store";
import {
  blogPostSchema,
  productSchema,
  projectSchema,
  serviceSchema,
  siteSettingsSchema,
} from "@/lib/validations/schemas";

const ALLOWED_TABLES = new Set([
  "products",
  "projects",
  "services",
  "blog_posts",
  "pages",
  "contact_messages",
  "site_settings",
  "system_credentials",
]);

function validatePayload(table: string, body: unknown) {
  switch (table) {
    case "products":
      return productSchema.safeParse(body);
    case "projects":
      return projectSchema.safeParse(body);
    case "services":
      return serviceSchema.safeParse(body);
    case "blog_posts":
      return blogPostSchema.safeParse(body);
    case "site_settings":
      return siteSettingsSchema.safeParse(body);
    default:
      return { success: true as const, data: body };
  }
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ table: string }> }
) {
  const { table } = await params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Geçersiz tablo." }, { status: 400 });
  }

  const { isAuthorized } = await getAdminUser();
  if (!isAuthorized) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ data: localList(table) });
  }

  const orderCol = table === "services" ? "sort_order" : "created_at";
  const ascending = table === "services";

  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order(orderCol, { ascending });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ table: string }> }
) {
  const { table } = await params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Geçersiz tablo." }, { status: 400 });
  }

  const { isAuthorized } = await getAdminUser();
  if (!isAuthorized) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const supabase = await createClient();

  const body = await req.json();
  const parsed = validatePayload(table, body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Doğrulama hatası.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const payload = { ...(parsed.data as Record<string, unknown>) };
  if (payload.status === "published" && !payload.published_at) {
    payload.published_at = new Date().toISOString();
  }

  if (!supabase) {
    const data = localInsert(table, payload);
    return NextResponse.json({ data }, { status: 201 });
  }

  const { data, error } = await supabase.from(table).insert(payload).select().single();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ table: string }> }
) {
  const { table } = await params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Geçersiz tablo." }, { status: 400 });
  }

  const { isAuthorized } = await getAdminUser();
  if (!isAuthorized) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const supabase = await createClient();

  const body = (await req.json()) as Record<string, unknown>;
  const id = body.id as string | undefined;
  if (!id) {
    return NextResponse.json({ error: "Kayıt ID gereklidir." }, { status: 400 });
  }

  const rest: Record<string, unknown> = { ...body };
  delete rest.id;
  delete rest.created_at;
  delete rest.updated_at;

  if (
    table !== "contact_messages" &&
    table !== "pages" &&
    table !== "system_credentials"
  ) {
    const parsed = validatePayload(table, rest);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Doğrulama hatası.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }
  }

  const updateData = { ...rest };
  if (updateData.status === "published" && !updateData.published_at) {
    updateData.published_at = new Date().toISOString();
  }

  if (!supabase) {
    const data = localUpdate(table, id, updateData);
    if (!data) {
      return NextResponse.json({ error: "Kayıt bulunamadı." }, { status: 404 });
    }
    return NextResponse.json({ data });
  }

  const { data, error } = await supabase
    .from(table)
    .update(updateData)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ table: string }> }
) {
  const { table } = await params;
  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: "Geçersiz tablo." }, { status: 400 });
  }

  const { isAuthorized } = await getAdminUser();
  if (!isAuthorized) {
    return NextResponse.json({ error: "Yetkisiz erişim." }, { status: 401 });
  }

  const supabase = await createClient();

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Kayıt ID gereklidir." }, { status: 400 });
  }

  if (!supabase) {
    localDelete(table, id);
    return NextResponse.json({ ok: true });
  }

  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
