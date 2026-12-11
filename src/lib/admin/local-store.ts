import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { SECTOR_META_LIST } from "@/lib/content/sectors";

type StoreTable =
  | "products"
  | "projects"
  | "services"
  | "blog_posts"
  | "pages"
  | "contact_messages"
  | "site_settings"
  | "system_credentials"
  | "admin_access_keys"
  | "admin_activity_logs";

type StoreRow = Record<string, unknown> & {
  id: string;
  created_at: string;
  updated_at?: string;
};

type StoreData = Record<StoreTable, StoreRow[]>;

const STORE_PATH = process.env.VERCEL
  ? path.join("/tmp", "stonecouper-store.json")
  : path.join(process.cwd(), ".data", "stonecouper-store.json");

function createSeededProducts(timestamp: string): StoreRow[] {
  return SECTOR_META_LIST.map((sector, index) => ({
    id: `sector-${sector.id}`,
    name: `${sector.sector} Sistemi`,
    slug: sector.id,
    short_description: sector.description,
    content: sector.description,
    category: "Sektör Sistemi",
    product_status: "live",
    image_url: null,
    features: [
      "Size Özel Alan Adı (www.isletmeadi.com)",
      "Operasyon, Stok & Randevu Yönetimi",
      "Günlük Kasa, Ciro & Ön Muhasebe",
      "Tek Seferlik Ücretle Anahtar Teslim",
    ],
    tech_stack: ["Web & Mobil Panel", "SSL & Güvenli Sunucu"],
    used_by: [],
    external_url:
      sector.id === "dershaneler"
        ? "https://dershane-umber.vercel.app/"
        : `/services/${sector.id}`,
    seo_title: `${sector.sector} — STONE COUPER`,
    seo_description: sector.description,
    status: "published",
    featured: index < 4,
    created_at: timestamp,
    updated_at: timestamp,
  }));
}

function createSeededProjects(timestamp: string): StoreRow[] {
  return [
    {
      id: "project-arda-ressmi",
      title: "Arda Ressmi Erkek Kuaförü",
      slug: "arda-ressmi-erkek-kuaforu",
      short_description:
        "Markaya özel kurumsal vitrin tasarımı, online randevu sistemi, günlük/aylık ciro takibi ve kişiye özel yönetim paneliyle uçtan uca geliştirilen web ve mobil uyumlu dijital platform.",
      content: "PHONE_IMAGE: /images/showcase/astel.webp",
      category: "Kuaförler",
      image_url: "/images/showcase/aspc.webp",
      technologies: ["Kurumsal Vitrin", "Randevu Sistemi", "Ciro Takibi", "Özel Yönetim Paneli"],
      project_url: "https://www.ardaressmi.com",
      seo_title: "Arda Ressmi Erkek Kuaförü",
      seo_description: "Kuaför sektörü için geliştirilen dijital randevu ve ciro yönetim sistemi.",
      status: "published",
      featured: true,
      created_at: timestamp,
      updated_at: timestamp,
    },
    {
      id: "project-mustafa-kemal",
      title: "Mustafa Kemal Hair Studio",
      slug: "mustafa-kemal-hair-studio",
      short_description:
        "Salon deneyimini dijitale taşıyan modern vitrin, personel seçmeli online randevu takvimi, hizmet kataloğu ve anlık kasa/ciro yönetim altyapısı.",
      content: "PHONE_IMAGE: /images/showcase/mktel.webp",
      category: "Kuaförler",
      image_url: "/images/showcase/mkpc.webp",
      technologies: ["Kurumsal Vitrin", "Online Randevu", "Personel Takvimi", "Ciro Yönetimi"],
      project_url: "https://www.mustafakemalhairstudio.com",
      seo_title: "Mustafa Kemal Hair Studio",
      seo_description: "Hair studio için geliştirilen kurumsal vitrin ve randevu yönetim sistemi.",
      status: "published",
      featured: true,
      created_at: timestamp,
      updated_at: timestamp,
    },
  ];
}

function createInitialStore(): StoreData {
  const initialTimestamp = "2026-01-01T00:00:00.000Z";
  return {
    products: createSeededProducts(initialTimestamp),
    projects: createSeededProjects(initialTimestamp),
    services: [],
    blog_posts: [],
    pages: [],
    contact_messages: [],
    system_credentials: [],
    admin_access_keys: [],
    admin_activity_logs: [],
    site_settings: [
      {
        id: "default-settings",
        site_name: "STONE COUPER",
        site_description:
          "İşletmelere özel web siteleri, e-ticaret, mobil uygulamalar, masaüstü yazılımlar ve muhasebe/yönetim sistemleri.",
        contact_email: "stonecouper0@gmail.com",
        contact_phone: "",
        contact_address: "Türkiye'nin Her Noktasında",
        footer_text:
          "İşletmenize özel anahtar teslim web, mobil ve masaüstü yazılım çözümleri.",
        social_links: {
          instagram: "https://www.instagram.com/stonecouper/",
        },
        created_at: initialTimestamp,
        updated_at: initialTimestamp,
      },
    ],
  };
}

let memoryStore: StoreData | null = null;

function readStore(): StoreData {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf8");
      const parsed = JSON.parse(raw) as Partial<StoreData>;
      const base = createInitialStore();
      const existingProducts = parsed.products ?? [];
      const existingProductIds = new Set(existingProducts.map((p) => p.slug));
      const mergedProducts = [
        ...existingProducts,
        ...base.products.filter((p) => !existingProductIds.has(p.slug)),
      ];

      memoryStore = {
        products: mergedProducts.length > 0 ? mergedProducts : base.products,
        projects:
          parsed.projects && parsed.projects.length > 0
            ? parsed.projects
            : base.projects,
        services: parsed.services ?? base.services,
        blog_posts: parsed.blog_posts ?? base.blog_posts,
        pages: parsed.pages ?? base.pages,
        contact_messages: parsed.contact_messages ?? base.contact_messages,
        system_credentials:
          parsed.system_credentials ?? base.system_credentials,
        admin_access_keys:
          parsed.admin_access_keys ?? base.admin_access_keys,
        admin_activity_logs:
          parsed.admin_activity_logs ?? base.admin_activity_logs,
        site_settings:
          parsed.site_settings && parsed.site_settings.length > 0
            ? parsed.site_settings
            : base.site_settings,
      };
      return memoryStore;
    }
  } catch {
    // Fall back to memory store
  }
  if (!memoryStore) {
    memoryStore = createInitialStore();
  }
  return memoryStore;
}

function writeStore(data: StoreData) {
  memoryStore = data;
  try {
    const dir = path.dirname(STORE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Keep in-memory store if filesystem is read-only
  }
}

export function localList(table: string): StoreRow[] {
  const store = readStore();
  const rows = [...(store[table as StoreTable] ?? [])];
  if (table === "services") {
    return rows.sort(
      (a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0)
    );
  }
  return rows.sort((a, b) =>
    String(b.created_at ?? "").localeCompare(String(a.created_at ?? ""))
  );
}

export function localInsert(
  table: string,
  payload: Record<string, unknown>
): StoreRow {
  const store = readStore();
  const now = new Date().toISOString();
  const row: StoreRow = {
    is_read: false,
    is_replied: false,
    ...payload,
    id: (payload.id as string | undefined) || randomUUID(),
    created_at: now,
    updated_at: now,
  };
  const key = table as StoreTable;
  store[key] = [row, ...(store[key] ?? [])];
  writeStore(store);
  return row;
}

export function localUpdate(
  table: string,
  id: string,
  patch: Record<string, unknown>
): StoreRow | null {
  const store = readStore();
  const key = table as StoreTable;
  const rows = store[key] ?? [];
  const idx = rows.findIndex((r) => r.id === id);
  if (idx === -1) return null;

  const updated: StoreRow = {
    ...rows[idx],
    ...patch,
    id,
    updated_at: new Date().toISOString(),
  };
  rows[idx] = updated;
  store[key] = rows;
  writeStore(store);
  return updated;
}

export function localDelete(table: string, id: string): boolean {
  const store = readStore();
  const key = table as StoreTable;
  const rows = store[key] ?? [];
  const next = rows.filter((r) => r.id !== id);
  if (next.length === rows.length) return false;
  store[key] = next;
  writeStore(store);
  return true;
}
