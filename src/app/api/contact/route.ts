import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations/schemas";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { localInsert } from "@/lib/admin/local-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Lütfen form alanlarını eksiksiz ve geçerli biçimde doldurun.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot spam protection
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    if (!isSupabaseConfigured()) {
      localInsert("contact_messages", {
        full_name: parsed.data.full_name,
        email: parsed.data.email || "-",
        phone: parsed.data.phone || null,
        company: parsed.data.company || null,
        service_interest: parsed.data.service_interest,
        budget: parsed.data.budget || null,
        message: parsed.data.message,
      });
      return NextResponse.json(
        {
          ok: true,
          message: "Talebiniz sisteme başarıyla kaydedildi.",
        },
        { status: 201 }
      );
    }

    const supabase = await createClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Sunucu veritabanı istemcisi başlatılamadı." },
        { status: 503 }
      );
    }

    const { error } = await supabase.from("contact_messages").insert({
      full_name: parsed.data.full_name,
      email: parsed.data.email || "-",
      phone: parsed.data.phone || null,
      company: parsed.data.company || null,
      service_interest: parsed.data.service_interest,
      budget: parsed.data.budget || null,
      message: parsed.data.message,
    });

    if (error) {
      return NextResponse.json(
        { error: "Mesajınız kaydedilirken bir veritabanı hatası oluştu." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Talebiniz sisteme başarıyla kaydedildi.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Geçersiz istek gövdesi." },
      { status: 400 }
    );
  }
}
